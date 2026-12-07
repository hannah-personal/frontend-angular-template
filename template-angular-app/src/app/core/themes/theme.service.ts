import { computed, DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';

import { readStored, writeStored } from '../storage/local-storage';

export const THEMES = ['default'] as const;
export type Theme = (typeof THEMES)[number];

export const MODES = ['system', 'light', 'dark'] as const;
export type Mode = (typeof MODES)[number];

export const THEME_LABELS: Record<Theme, string> = {
  default: 'layout.theme.themes.default',
};

export const MODE_LABELS: Record<Mode, string> = {
  system: 'layout.theme.modes.system',
  light: 'layout.theme.modes.light',
  dark: 'layout.theme.modes.dark',
};

const STORAGE_KEY = { theme: 'app.theme', mode: 'app.mode' } as const;

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;
  private readonly darkQuery = this.document.defaultView?.matchMedia(
    '(prefers-color-scheme: dark)',
  );
  private readonly systemDark = signal(this.darkQuery?.matches ?? false);

  readonly theme = signal<Theme>(readStored(STORAGE_KEY.theme, THEMES) ?? 'default');
  readonly mode = signal<Mode>(readStored(STORAGE_KEY.mode, MODES) ?? 'system');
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
      writeStored(key, undefined);
    } else {
      this.root.setAttribute(attr, value);
      writeStored(key, value);
    }
  }
}
