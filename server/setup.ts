import { seedDatabase } from "./seed";

let initialized = false;
let initPromise: Promise<void> | null = null;

export async function ensureInitialized(): Promise<void> {
  if (initialized) return;
  if (!initPromise) {
    initPromise = seedDatabase().then(() => {
      initialized = true;
    });
  }
  return initPromise;
}
