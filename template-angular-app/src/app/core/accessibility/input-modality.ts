import {
  DOCUMENT,
  EnvironmentProviders,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';

export function provideInputModality(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const document = inject(DOCUMENT);
    const root = document.documentElement;
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Tab') root.dataset['inputModality'] = 'keyboard';
      },
      true,
    );
    document.addEventListener(
      'pointerdown',
      () => (root.dataset['inputModality'] = 'pointer'),
      true,
    );
  });
}
