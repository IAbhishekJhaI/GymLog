import { MUSCLE_MAP } from './muscles';
import type { AppData, Exercise, MuscleId } from '../types';

const DB_NAME = 'musclelog_db';
const DB_VERSION = 1;
const STORE_NAME = 'state';
const STATE_KEY = 'app_data_v1';
const LS_FALLBACK_KEY = 'musclelog_state_v1';

const EMPTY_DATA: AppData = {
  exercises: [],
  logs: [],
};

// Map legacy 16-muscle IDs seamlessly to the detailed 29-muscle model
const LEGACY_MUSCLE_MIGRATION: Record<string, MuscleId> = {
  chest: 'mid_lower_chest',
  shoulders: 'front_delts',
  traps: 'upper_traps',
  biceps: 'biceps_long_head',
  triceps: 'triceps_long_head',
  abs: 'upper_abs',
  upper_back: 'mid_traps_rhomboids',
  glutes: 'glutes_max',
  quads: 'quads_center',
  calves: 'calves_gastroc',
};

function migrateMuscleId(id: string): MuscleId | null {
  if (id in MUSCLE_MAP) return id as MuscleId;
  if (id in LEGACY_MUSCLE_MIGRATION) return LEGACY_MUSCLE_MIGRATION[id];
  return null;
}

function migrateExercise(ex: Exercise): Exercise {
  const primary = migrateMuscleId(ex.primaryMuscle as string) ?? 'mid_lower_chest';
  const secondarySet = new Set<MuscleId>();
  for (const s of ex.secondaryMuscles ?? []) {
    const mapped = migrateMuscleId(s as string);
    if (mapped && mapped !== primary) {
      secondarySet.add(mapped);
    }
  }
  return {
    ...ex,
    primaryMuscle: primary,
    secondaryMuscles: Array.from(secondarySet),
  };
}

let cachedDbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (cachedDbPromise) return cachedDbPromise;

  cachedDbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onclose = () => {
        cachedDbPromise = null;
      };
      db.onversionchange = () => {
        db.close();
        cachedDbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      cachedDbPromise = null;
      reject(req.error);
    };
  });

  return cachedDbPromise;
}

function normalizeData(raw: unknown): AppData {
  if (!raw || typeof raw !== 'object') return EMPTY_DATA;
  const obj = raw as Partial<AppData>;
  return {
    exercises: Array.isArray(obj.exercises) ? obj.exercises.map(migrateExercise) : [],
    logs: Array.isArray(obj.logs) ? obj.logs : [],
  };
}

export async function loadAppData(): Promise<AppData> {
  try {
    const db = await openDb();
    const idbData = await new Promise<unknown>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (idbData) {
      return normalizeData(idbData);
    }
  } catch {
    // Fallback to localStorage if IndexedDB is unavailable
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      return normalizeData(JSON.parse(raw));
    }
  } catch {
    // Ignore parse errors
  }

  return EMPTY_DATA;
}

export async function saveAppData(data: AppData): Promise<void> {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota errors on mirror
  }

  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(data, STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // localStorage mirror already saved
  }
}

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
