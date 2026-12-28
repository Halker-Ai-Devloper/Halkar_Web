import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createInitialSeed, type StoreSchema } from './seed.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

function ensureDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

let cachedStore: StoreSchema | null = null;

export function getStore(): StoreSchema {
  if (cachedStore) return cachedStore;
  ensureDirs();
  if (fs.existsSync(STORE_PATH)) {
    try {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as StoreSchema;
      if (parsed && parsed.settings && Array.isArray(parsed.projects)) {
        cachedStore = parsed;
        return cachedStore;
      }
    } catch (err) {
      console.warn('Store file unreadable, initializing fresh seed:', err);
    }
  }
  const initial = createInitialSeed();
  cachedStore = initial;
  persistStore(initial);
  return initial;
}

export function persistStore(store: StoreSchema): void {
  ensureDirs();
  const tmpPath = `${STORE_PATH}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
  cachedStore = store;
}

export function logActivity(
  store: StoreSchema,
  action: string,
  entityType: string,
  entityName: string,
  actor: string
): void {
  store.activities.unshift({
    id: `act-${crypto.randomUUID().slice(0, 8)}`,
    action,
    entityType,
    entityName,
    actor,
    timestamp: new Date().toISOString(),
  });
  if (store.activities.length > 50) {
    store.activities = store.activities.slice(0, 50);
  }
}

export function createSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80) || `item-${Date.now()}`;
}
