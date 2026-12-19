// Server-only storage for Dev10 Ventures applications.
//
// Production: Supabase (Postgres) through its REST API with the service-role
// key. The table has row-level security on and no policies, so browsers can't
// read or write it; only this server code can.
//
// Development only: if Supabase isn't configured, applications go to
// .data/venture-applications.json so the flow can be tried without a database.
// That fallback is refused in production, where a missing configuration makes
// getStore() return null and the API answers 503.

import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import type { CleanApplication } from './fields';

export type ReviewStatus = 'new' | 'shortlist' | 'pass';
export const REVIEW_STATUSES: ReviewStatus[] = ['new', 'shortlist', 'pass'];

export type NotifyStatus = 'pending' | 'sent' | 'failed' | 'not_configured';

export type StoredApplication = Omit<CleanApplication, 'acknowledged'> & {
  id: string;
  createdAt: string;
  status: ReviewStatus;
  reviewedAt: string | null;
  clientKey: string;
  acknowledged: boolean;
  ipHash: string | null;
  notifyStatus: NotifyStatus;
  notifyError: string | null;
};

export type NewApplication = CleanApplication & { clientKey: string; ipHash: string | null };

export interface VenturesStore {
  readonly kind: 'supabase' | 'local';
  /** Inserts unless an application with the same clientKey exists; returns whichever is stored. */
  insertOnce(row: NewApplication): Promise<{ app: StoredApplication; created: boolean }>;
  getByClientKey(clientKey: string): Promise<StoredApplication | null>;
  countSince(ipHash: string, sinceIso: string): Promise<number>;
  list(): Promise<StoredApplication[]>;
  setStatus(id: string, status: ReviewStatus): Promise<boolean>;
  setNotify(id: string, status: NotifyStatus, error: string | null): Promise<void>;
}

export function storeConfigError(): string | null {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  if (process.env.NODE_ENV !== 'production') return null; // local file fallback
  return 'Application storage is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.';
}

export function getStore(): VenturesStore | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) return supabaseStore(url.replace(/\/+$/, ''), key);
  if (process.env.NODE_ENV !== 'production') return localStore();
  return null;
}

// ---------- Supabase (PostgREST) ----------

type Row = {
  id: string;
  created_at: string;
  status: ReviewStatus;
  reviewed_at: string | null;
  client_key: string;
  name: string;
  email: string;
  company: string | null;
  idea: string;
  product_url: string | null;
  proof: string;
  proof_links: string[];
  first_customers: string;
  operator: string;
  weekly_hours: string;
  two_week_test: string;
  acknowledged_terms: boolean;
  ip_hash: string | null;
  notify_status: NotifyStatus;
  notify_error: string | null;
};

function fromRow(r: Row): StoredApplication {
  return {
    id: r.id,
    createdAt: r.created_at,
    status: r.status,
    reviewedAt: r.reviewed_at,
    clientKey: r.client_key,
    name: r.name,
    email: r.email,
    company: r.company,
    idea: r.idea,
    productUrl: r.product_url,
    proof: r.proof,
    proofLinks: r.proof_links ?? [],
    firstCustomers: r.first_customers,
    operator: r.operator,
    weeklyHours: r.weekly_hours,
    twoWeekTest: r.two_week_test,
    acknowledged: r.acknowledged_terms,
    ipHash: r.ip_hash,
    notifyStatus: r.notify_status,
    notifyError: r.notify_error,
  };
}

function toRow(a: NewApplication) {
  return {
    client_key: a.clientKey,
    name: a.name,
    email: a.email,
    company: a.company,
    idea: a.idea,
    product_url: a.productUrl,
    proof: a.proof,
    proof_links: a.proofLinks,
    first_customers: a.firstCustomers,
    operator: a.operator,
    weekly_hours: a.weeklyHours,
    two_week_test: a.twoWeekTest,
    acknowledged_terms: a.acknowledged,
    ip_hash: a.ipHash,
  };
}

export class StoreError extends Error {
  readonly code: string;
  constructor(code: string) {
    // Only the operation and HTTP status: never response bodies, which can echo answers.
    super(`Venture applications store error: ${code}`);
    this.code = code;
  }
}

function supabaseStore(baseUrl: string, key: string): VenturesStore {
  const table = `${baseUrl}/rest/v1/venture_applications`;
  const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };

  async function request(op: string, url: string, init: RequestInit & { prefer?: string } = {}): Promise<Row[]> {
    const res = await fetch(url, {
      ...init,
      headers: { ...headers, ...(init.prefer ? { Prefer: init.prefer } : {}) },
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new StoreError(`${op}_http_${res.status}`);
    if (res.status === 204) return [];
    return (await res.json()) as Row[];
  }

  const store: VenturesStore = {
    kind: 'supabase',
    async getByClientKey(clientKey) {
      const rows = await request('get', `${table}?select=*&client_key=eq.${encodeURIComponent(clientKey)}&limit=1`);
      return rows[0] ? fromRow(rows[0]) : null;
    },
    async insertOnce(app) {
      const rows = await request('insert', `${table}?on_conflict=client_key`, {
        method: 'POST',
        body: JSON.stringify(toRow(app)),
        prefer: 'resolution=ignore-duplicates,return=representation',
      });
      if (rows[0]) return { app: fromRow(rows[0]), created: true };
      const existing = await store.getByClientKey(app.clientKey);
      if (!existing) throw new StoreError('insert_lost');
      return { app: existing, created: false };
    },
    async countSince(ipHash, sinceIso) {
      const rows = await request(
        'count',
        `${table}?select=id&ip_hash=eq.${encodeURIComponent(ipHash)}&created_at=gte.${encodeURIComponent(sinceIso)}&limit=100`,
      );
      return rows.length;
    },
    async list() {
      const rows = await request('list', `${table}?select=*&order=created_at.desc&limit=1000`);
      return rows.map(fromRow);
    },
    async setStatus(id, status) {
      const rows = await request('status', `${table}?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, reviewed_at: new Date().toISOString() }),
        prefer: 'return=representation',
      });
      return rows.length === 1;
    },
    async setNotify(id, status, error) {
      await request('notify', `${table}?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ notify_status: status, notify_error: error }),
        prefer: 'return=minimal',
      });
    },
  };
  return store;
}

// ---------- local JSON file (development only) ----------

const LOCAL_FILE = path.join(process.cwd(), '.data', 'venture-applications.json');
let queue: Promise<unknown> = Promise.resolve();

function serialised<T>(fn: () => Promise<T>): Promise<T> {
  const next = queue.then(fn, fn);
  queue = next.catch(() => undefined);
  return next;
}

async function readAll(): Promise<StoredApplication[]> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, 'utf8')) as StoredApplication[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw err;
  }
}

async function writeAll(apps: StoredApplication[]) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  const tmp = `${LOCAL_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(apps, null, 2));
  await fs.rename(tmp, LOCAL_FILE);
}

function localStore(): VenturesStore {
  return {
    kind: 'local',
    getByClientKey: (clientKey) => serialised(async () => (await readAll()).find((a) => a.clientKey === clientKey) ?? null),
    insertOnce: (row) =>
      serialised(async () => {
        const apps = await readAll();
        const existing = apps.find((a) => a.clientKey === row.clientKey);
        if (existing) return { app: existing, created: false };
        const app: StoredApplication = {
          ...row,
          id: randomUUID(),
          createdAt: new Date().toISOString(),
          status: 'new',
          reviewedAt: null,
          notifyStatus: 'pending',
          notifyError: null,
        };
        apps.push(app);
        await writeAll(apps);
        return { app, created: true };
      }),
    countSince: (ipHash, sinceIso) =>
      serialised(async () => (await readAll()).filter((a) => a.ipHash === ipHash && a.createdAt >= sinceIso).length),
    list: () =>
      serialised(async () => (await readAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt))),
    setStatus: (id, status) =>
      serialised(async () => {
        const apps = await readAll();
        const app = apps.find((a) => a.id === id);
        if (!app) return false;
        app.status = status;
        app.reviewedAt = new Date().toISOString();
        await writeAll(apps);
        return true;
      }),
    setNotify: (id, status, error) =>
      serialised(async () => {
        const apps = await readAll();
        const app = apps.find((a) => a.id === id);
        if (!app) return;
        app.notifyStatus = status;
        app.notifyError = error;
        await writeAll(apps);
      }),
  };
}
