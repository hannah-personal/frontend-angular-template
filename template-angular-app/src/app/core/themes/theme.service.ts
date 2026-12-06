import { computed, DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';

export const THEMES = ['default'] as const;
export type Theme = (typeof THEMES)[number];

export const MODES = ['system', 'light', 'dark'] as const;
export type Mode = (typeof MODES)[number];

const STORAGE_KEY = { theme: 'app.theme', mode: 'app.mode' } as const;

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly darkQuery = this.document.defaultView?.matchMedia(
    '(prefers-color-scheme: dark)',
  );
  private readonly systemDark = signal(this.darkQuery?.matches ?? false);

  readonly theme = signal<Theme>(readStored(STORAGE_KEY.theme, THEMES, 'default'));
  readonly mode = signal<Mode>(readStored(STORAGE_KEY.mode, MODES, 'system'));
  readonly isDark = computed(() =>
    this.mode() === 'system' ? this.systemDark() : this.mode() === 'dark',
  );

  constructor() {
    this.darkQuery?.addEventListener('change', (event) => this.systemDark.set(event.matches));
    effect(() => this.sync('data-theme', STORAGE_KEY.theme, this.theme(), 'default'));
    effect(() => this.sync('data-mode', STORAGE_KEY.mode, this.mode(), 'system'));
  }

  setDark(dark: boolean): void {
    this.mode.set(dark ? 'dark' : 'light');
  }

  private sync(attr: string, key: string, value: string, fallback: string): void {
    if (value === fallback) {
      this.root.removeAttribute(attr);
      storage()?.removeItem(key);
    } else {
      this.root.setAttribute(attr, value);
      storage()?.setItem(key, value);
    }
  }
}

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  const value = storage()?.getItem(key);
  return allowed.includes(value as T) ? (value as T) : fallback;
}

function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}
