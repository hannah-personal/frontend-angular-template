import { DOCUMENT, inject, InjectionToken } from '@angular/core';

/** Defaults to <title> in src/index.html. */
export const APP_NAME = new InjectionToken<string>('APP_NAME', {
  providedIn: 'root',
  factory: () => inject(DOCUMENT).title,
});
