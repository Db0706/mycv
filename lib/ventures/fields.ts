// Shared by the application form (browser) and the submit API (server):
// one definition of every field, its limits, and how it is validated and
// normalised, so the two can never disagree.

export type TextFieldKey =
  | 'name'
  | 'email'
  | 'company'
  | 'idea'
  | 'productUrl'
  | 'proof'
  | 'proofLinks'
  | 'firstCustomers'
  | 'operator'
  | 'weeklyHours'
  | 'twoWeekTest';

export type FieldKey = TextFieldKey | 'acknowledged';

export type Draft = Record<TextFieldKey, string> & { acknowledged: boolean };

export type FieldErrors = Partial<Record<FieldKey, string>>;

type Kind = 'line' | 'email' | 'url' | 'urls' | 'text';

export type FieldDef = {
  key: TextFieldKey;
  kind: Kind;
  label: string;
  hint?: string;
  required: boolean;
  min?: number;
  max: number;
  autoComplete?: string;
  placeholder?: string;
};

export const FIELDS: Record<TextFieldKey, FieldDef> = {
  name: { key: 'name', kind: 'line', label: 'Your name', required: true, min: 2, max: 100, autoComplete: 'name' },
  email: {
    key: 'email',
    kind: 'email',
    label: 'Email',
    hint: 'We only use this to reply about your application.',
    required: true,
    max: 254,
    autoComplete: 'email',
  },
  company: { key: 'company', kind: 'line', label: 'Team or company name', required: false, max: 120, autoComplete: 'organization' },
  idea: {
    key: 'idea',
    kind: 'text',
    label: 'What do you want to build, who would pay for it, and why?',
    hint: 'A few sentences is plenty. Be specific about the buyer.',
    required: true,
    min: 20,
    max: 2000,
  },
  productUrl: {
    key: 'productUrl',
    kind: 'url',
    label: 'Existing product link',
    hint: 'If something is already live, link it.',
    required: false,
    max: 300,
    placeholder: 'https://',
  },
  proof: {
    key: 'proof',
    kind: 'text',
    label: 'What have you personally sold, grown or launched?',
    hint: 'One example from any business or project: your role and the result, with a number if you have one (customers, revenue, sign-ups, conversion).',
    required: true,
    min: 20,
    max: 2000,
  },
  proofLinks: {
    key: 'proofLinks',
    kind: 'urls',
    label: 'Supporting links',
    hint: 'Up to three, separated by spaces.',
    required: false,
    max: 1000,
  },
  firstCustomers: {
    key: 'firstCustomers',
    kind: 'text',
    label: 'How would you get the first 10 paying customers?',
    hint: 'The exact audience, where you reach them today and the first offer you’d test. Already selling? Say how you found those customers and how you’d get the next 10.',
    required: true,
    min: 20,
    max: 2000,
  },
  operator: {
    key: 'operator',
    kind: 'text',
    label: 'Who will run the business after launch, and what will they own?',
    hint: 'Cover growth, customer support and day-to-day decisions. Solo? Answer “I will” and say what you’ll handle.',
    required: true,
    min: 5,
    max: 2000,
  },
  weeklyHours: {
    key: 'weeklyHours',
    kind: 'line',
    label: 'Realistic weekly time commitment',
    hint: 'For example: 15 hours a week, or two of us full-time.',
    required: true,
    min: 1,
    max: 80,
  },
  twoWeekTest: {
    key: 'twoWeekTest',
    kind: 'text',
    label: 'What can you do in the next two weeks to prove people will pay?',
    hint: 'One practical test and the result that would convince you, like pilot customers committing or a paid offer to an audience you already reach.',
    required: true,
    min: 20,
    max: 1500,
  },
};

export const ACKNOWLEDGEMENT =
  'I understand this is a selective venture partnership with a proposed 50/50 profit split, and that terms are agreed before any work begins.';

export const STEPS: { title: string; fields: FieldKey[] }[] = [
  { title: 'The opportunity', fields: ['name', 'email', 'company', 'idea', 'productUrl'] },
  { title: 'The proof', fields: ['proof', 'proofLinks', 'firstCustomers'] },
  { title: 'Who runs it', fields: ['operator', 'weeklyHours', 'twoWeekTest', 'acknowledged'] },
];

export const MAX_LINKS = 3;

export function emptyDraft(): Draft {
  return {
    name: '',
    email: '',
    company: '',
    idea: '',
    productUrl: '',
    proof: '',
    proofLinks: '',
    firstCustomers: '',
    operator: '',
    weeklyHours: '',
    twoWeekTest: '',
    acknowledged: false,
  };
}

// ---------- normalisation ----------

// Control characters other than tab/newline, plus zero-width and bidi overrides.
const UNSAFE_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;

function cleanLine(value: string): string {
  return value.replace(UNSAFE_CHARS, '').replace(/\s+/g, ' ').trim();
}

function cleanText(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .replace(UNSAFE_CHARS, '')
    .replace(/\t/g, ' ')
    .split('\n')
    .map((line) => line.replace(/ {2,}/g, ' ').trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns a normalised http(s) URL, or null if it isn't one. */
export function normaliseUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (!url.hostname.includes('.') || url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function splitLinks(raw: string): string[] {
  return raw.split(/[\s,]+/).map((s) => s.trim()).filter(Boolean);
}

export type CleanApplication = {
  name: string;
  email: string;
  company: string | null;
  idea: string;
  productUrl: string | null;
  proof: string;
  proofLinks: string[];
  firstCustomers: string;
  operator: string;
  weeklyHours: string;
  twoWeekTest: string;
  acknowledged: true;
};

function fieldError(def: FieldDef, value: string): string | undefined {
  if (!value) return def.required ? 'This one is required.' : undefined;
  if (def.max && value.length > def.max) return `Keep this under ${def.max.toLocaleString('en-GB')} characters.`;
  switch (def.kind) {
    case 'email':
      return EMAIL_RE.test(value) ? undefined : 'Enter an email address, like name@example.com.';
    case 'url':
      return normaliseUrl(value) ? undefined : 'Enter a full link, like https://example.com.';
    case 'urls': {
      const links = splitLinks(value);
      if (links.length > MAX_LINKS) return `Add up to ${MAX_LINKS} links.`;
      return links.every((l) => normaliseUrl(l)) ? undefined : 'One of these isn’t a link. Use full links like https://example.com.';
    }
    default:
      if (def.min && value.length < def.min) {
        return def.kind === 'text' ? 'Add a little more detail. A sentence or two is enough.' : 'This looks too short.';
      }
      return undefined;
  }
}

function cleanValue(def: FieldDef, raw: unknown): string {
  const value = typeof raw === 'string' ? raw : '';
  if (def.kind === 'text') return cleanText(value);
  if (def.kind === 'urls') return value.trim();
  return cleanLine(value);
}

/** Validates the given fields of a draft (used per step in the browser). */
export function validateFields(draft: Partial<Record<FieldKey, unknown>>, keys: FieldKey[]): FieldErrors {
  const errors: FieldErrors = {};
  for (const key of keys) {
    if (key === 'acknowledged') {
      if (draft.acknowledged !== true) errors.acknowledged = 'Please confirm this to submit.';
      continue;
    }
    const def = FIELDS[key];
    const message = fieldError(def, cleanValue(def, draft[key]));
    if (message) errors[key] = message;
  }
  return errors;
}

export const ALL_FIELDS: FieldKey[] = STEPS.flatMap((s) => s.fields);

/** Full server-side validation and normalisation of an untrusted payload. */
export function parseApplication(
  input: Record<string, unknown>,
): { ok: true; value: CleanApplication } | { ok: false; errors: FieldErrors } {
  const errors = validateFields(input, ALL_FIELDS);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const get = (key: TextFieldKey) => cleanValue(FIELDS[key], input[key]);
  const productUrl = get('productUrl');
  return {
    ok: true,
    value: {
      name: get('name'),
      email: get('email').toLowerCase(),
      company: get('company') || null,
      idea: get('idea'),
      productUrl: productUrl ? normaliseUrl(productUrl) : null,
      proof: get('proof'),
      proofLinks: splitLinks(get('proofLinks')).map((l) => normaliseUrl(l) as string),
      firstCustomers: get('firstCustomers'),
      operator: get('operator'),
      weeklyHours: get('weeklyHours'),
      twoWeekTest: get('twoWeekTest'),
      acknowledged: true,
    },
  };
}

export function stepOfField(key: FieldKey): number {
  return STEPS.findIndex((s) => s.fields.includes(key));
}

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
