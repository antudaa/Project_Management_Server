// src/utils/get-env.ts
export function getEnv(name: string, fallback?: string) {
  const raw = process.env[name] ?? fallback;
  if (raw === undefined || raw === '') {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return String(raw).trim();
}
