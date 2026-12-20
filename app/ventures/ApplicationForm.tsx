'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ACKNOWLEDGEMENT,
  FIELDS,
  STEPS,
  emptyDraft,
  stepOfField,
  validateFields,
  type Draft,
  type FieldErrors,
  type FieldKey,
  type TextFieldKey,
} from '@/lib/ventures/fields';
import styles from './ventures.module.css';

const STORAGE_KEY = 'dev10-ventures-application-v1';
const CONTACT = 'contact@deandev10.info';

type Saved = { draft: Draft; step: number; clientKey: string; startedAt: number };

function newKey(): string {
  const c: Crypto = globalThis.crypto;
  if (typeof c.randomUUID === 'function') return c.randomUUID();
  // Fallback for older browsers: RFC 4122 v4 from getRandomValues.
  const b = c.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** Created when the applicant first types; identifies this application across retries. */
function createMeta() {
  return { clientKey: newKey(), startedAt: Date.now() };
}

function loadSaved(): Saved | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Saved;
    if (!saved || typeof saved !== 'object' || !saved.draft) return null;
    return { ...saved, draft: { ...emptyDraft(), ...saved.draft }, step: Math.min(Math.max(saved.step | 0, 0), STEPS.length - 1) };
  } catch {
    return null;
  }
}

function persist(saved: Saved | null) {
  try {
    if (saved) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode or blocked storage: answers still live in memory for this visit.
  }
}

type Status = 'editing' | 'submitting' | 'success';

const TITLE_ID = 'apply-step-title';
const BANNER_ID = 'apply-error';

// Rendered in the browser only (see ApplicationFormLoader), so it can restore
// an unfinished application from this tab on its first render.
export default function ApplicationForm() {
  const [saved] = useState(loadSaved);
  const [draft, setDraft] = useState<Draft>(() => saved?.draft ?? emptyDraft());
  const [step, setStep] = useState(() => saved?.step ?? 0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('editing');
  const [banner, setBanner] = useState<string | null>(null);
  const meta = useRef<{ clientKey: string; startedAt: number } | null>(
    saved ? { clientKey: saved.clientKey, startedAt: saved.startedAt } : null,
  );
  const inFlight = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  // Which element to focus after the next render (a field, the step heading or the error banner).
  const [focusRequest, setFocusRequest] = useState<{ id: string; n: number } | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  // Keep answers in this tab so a reload or failed submission doesn't lose them.
  useEffect(() => {
    if (status === 'success' || !meta.current) return; // submitted, or nothing typed yet
    persist({ draft, step, ...meta.current });
  }, [draft, step, status]);

  // Focus after render, so the target exists even when the step just changed.
  // Moving to a new step focuses its heading, so keyboard and screen-reader users land in the right place.
  useEffect(() => {
    if (!focusRequest) return;
    const el = document.getElementById(focusRequest.id);
    if (!el) return;
    if (focusRequest.id === TITLE_ID) {
      el.focus({ preventScroll: true });
      el.closest('form')?.parentElement?.scrollIntoView({ block: 'start' });
    } else {
      el.focus();
    }
  }, [focusRequest]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  function ensureMeta() {
    if (!meta.current) meta.current = createMeta();
    return meta.current;
  }

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    ensureMeta();
    setDraft((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function focusAfterRender(id: string) {
    setFocusRequest((r) => ({ id, n: (r?.n ?? 0) + 1 }));
  }

  function focusField(key: FieldKey) {
    focusAfterRender(`v-${key}`);
  }

  function goTo(next: number) {
    setBanner(null);
    setStep(next);
    focusAfterRender(TITLE_ID);
  }

  function checkStep(index: number): boolean {
    const stepErrors = validateFields(draft, STEPS[index].fields);
    setErrors((e) => {
      const cleared = { ...e };
      for (const k of STEPS[index].fields) delete cleared[k];
      return { ...cleared, ...stepErrors };
    });
    const first = STEPS[index].fields.find((k) => stepErrors[k]);
    if (first) {
      focusField(first);
      return false;
    }
    return true;
  }

  async function submit() {
    if (inFlight.current) return; // double tap
    for (let i = 0; i < STEPS.length; i++) {
      if (Object.keys(validateFields(draft, STEPS[i].fields)).length > 0) {
        if (i !== step) goTo(i);
        checkStep(i);
        return;
      }
    }

    const { clientKey, startedAt } = ensureMeta();
    inFlight.current = true;
    setStatus('submitting');
    setBanner(null);

    let failure: string | null = null;
    let focusBanner = true;
    try {
      const res = await fetch('/api/ventures/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...draft, clientKey, startedAt, website: honeypot.current?.value ?? '' }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: FieldErrors };

      if (res.ok && data.ok) {
        persist(null);
        meta.current = null;
        setStatus('success');
        return;
      }

      if (res.status === 422 && data.errors) {
        const serverErrors = data.errors;
        setErrors(serverErrors);
        const first = (Object.keys(serverErrors) as FieldKey[]).sort((a, b) => stepOfField(a) - stepOfField(b))[0];
        if (first) {
          const target = stepOfField(first);
          if (target !== step) goTo(target);
          focusField(first);
        }
        failure = 'Some answers need another look. They’re highlighted below.';
        focusBanner = false; // the first highlighted field gets focus instead
      } else if (res.status === 429) {
        failure = 'Too many applications have come from your connection in the last hour. Your answers are saved here, so please try again later.';
      } else if (res.status === 503) {
        failure = `Applications are temporarily unavailable. Your answers are saved in this browser, so try again later or email ${CONTACT}.`;
      } else {
        failure = 'We couldn’t send your application. Your answers are still here, so please try again.';
      }
    } catch {
      failure = 'We couldn’t reach the server. Check your connection and try again. Your answers are still here.';
    } finally {
      inFlight.current = false;
    }

    setStatus('editing');
    setBanner(failure);
    if (focusBanner) focusAfterRender(BANNER_ID);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'submitting') return;
    if (step < STEPS.length - 1) {
      if (checkStep(step)) goTo(step + 1);
      return;
    }
    if (checkStep(step)) void submit();
  }

  if (status === 'success') {
    return (
      <div className={styles.formWrap}>
        <div ref={successRef} tabIndex={-1} className={styles.success} role="status" aria-live="polite">
          <div className={styles.successMark} aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h2>Application received.</h2>
          <p>We’ll review it and get in touch if there’s a fit.</p>
        </div>
      </div>
    );
  }

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function textField(key: TextFieldKey) {
    const def = FIELDS[key];
    const id = `v-${key}`;
    const hintId = def.hint ? `${id}-hint` : undefined;
    const errorId = errors[key] ? `${id}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
    const common = {
      id,
      name: key,
      value: draft[key],
      required: def.required,
      maxLength: def.max,
      'aria-invalid': errors[key] ? true : undefined,
      'aria-describedby': describedBy,
      onChange: (e: { target: { value: string } }) => update(key, e.target.value),
    };
    return (
      <div className={styles.field} key={key}>
        <label htmlFor={id} className={styles.label}>
          {def.label}
          {!def.required && <span className={styles.optional}> (optional)</span>}
        </label>
        {def.hint && (
          <p id={hintId} className={styles.hint}>
            {def.hint}
          </p>
        )}
        {def.kind === 'text' ? (
          <textarea {...common} className={styles.textarea} rows={5} />
        ) : (
          <input
            {...common}
            className={styles.input}
            type={def.kind === 'email' ? 'email' : def.kind === 'url' ? 'url' : 'text'}
            inputMode={def.kind === 'url' || def.kind === 'urls' ? 'url' : def.kind === 'email' ? 'email' : undefined}
            autoComplete={def.autoComplete ?? 'off'}
            autoCapitalize={def.kind === 'line' ? undefined : 'none'}
            spellCheck={def.kind === 'line' ? undefined : false}
            placeholder={def.placeholder}
          />
        )}
        {errors[key] && (
          <p id={errorId} className={styles.error}>
            {errors[key]}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={styles.formWrap}>
      <form onSubmit={onSubmit} noValidate aria-labelledby={TITLE_ID}>
        <div className={styles.progress}>
          <p className={styles.progressText}>
            Step {step + 1} of {STEPS.length}
          </p>
          <ol className={styles.progressSteps}>
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className={styles.progressStep}
                data-state={i < step ? 'done' : i === step ? 'current' : 'todo'}
                aria-current={i === step ? 'step' : undefined}
              >
                {s.title}
                {i < step && <span className={styles.srOnly}> (completed)</span>}
              </li>
            ))}
          </ol>
        </div>

        {banner && (
          <div id={BANNER_ID} tabIndex={-1} className={styles.banner} role="alert">
            {banner}
          </div>
        )}

        <h2 id={TITLE_ID} tabIndex={-1} className={styles.stepTitle}>
          {current.title}
        </h2>

        <div className={styles.fields}>
          {step === 0 && (
            <>
              {textField('name')}
              {textField('email')}
              {textField('company')}
              {textField('idea')}
              {textField('productUrl')}
            </>
          )}

          {step === 1 && (
            <>
              {textField('proof')}
              {textField('proofLinks')}
              {textField('firstCustomers')}
            </>
          )}

          {step === 2 && (
            <>
              {textField('operator')}
              {textField('weeklyHours')}
              {textField('twoWeekTest')}

              <div className={styles.field}>
                <label className={styles.check} data-invalid={errors.acknowledged ? 'true' : undefined}>
                  <input
                    id="v-acknowledged"
                    type="checkbox"
                    name="acknowledged"
                    checked={draft.acknowledged}
                    required
                    aria-invalid={errors.acknowledged ? true : undefined}
                    aria-describedby={errors.acknowledged ? 'v-acknowledged-error' : undefined}
                    onChange={(e) => update('acknowledged', e.target.checked)}
                  />
                  <span>{ACKNOWLEDGEMENT}</span>
                </label>
                {errors.acknowledged && (
                  <p id="v-acknowledged-error" className={styles.error}>
                    {errors.acknowledged}
                  </p>
                )}
              </div>

              <p className={styles.privacy}>
                <strong>Your privacy:</strong> Your application is emailed to Dean at Dev10 Studios, who reads it only to
                assess a possible partnership. This website doesn’t store it, and it’s never shared, used for marketing or
                tracked by analytics. It passes through our hosting and email providers on the way, and your IP address is used briefly to stop
                spam but isn’t kept. Dean deletes applications
                12 months after they’re received. To see, correct or delete yours, email{' '}
                <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
              </p>
            </>
          )}
        </div>

        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="v-website">Website</label>
          <input ref={honeypot} id="v-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        <div className={styles.actions}>
          {step > 0 && (
            <button type="button" className={styles.secondary} onClick={() => goTo(step - 1)} disabled={status === 'submitting'}>
              Back
            </button>
          )}
          <button type="submit" className={styles.primary} disabled={status === 'submitting'} aria-disabled={status === 'submitting'}>
            {isLast ? (status === 'submitting' ? 'Submitting…' : 'Submit application') : 'Continue'}
          </button>
        </div>
        <p className={styles.srOnly} aria-live="polite">
          {status === 'submitting' ? 'Submitting your application' : ''}
        </p>
      </form>
    </div>
  );
}
