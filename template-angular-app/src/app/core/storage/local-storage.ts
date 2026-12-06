export function readStored<T extends string>(key: string, allowed: readonly T[]): T | undefined {
  const value = storage()?.getItem(key);
  return allowed.includes(value as T) ? (value as T) : undefined;
}

export function writeStored(key: string, value: string | undefined): void {
  if (value === undefined) storage()?.removeItem(key);
  else storage()?.setItem(key, value);
}

function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}
