import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { APP_NAME } from '../../title/app-name.token';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-logo',
  template: `
    <svg class="mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" />
      <path d="M9 12 16 8l7 4-7 4Z M9 17l7 4 7-4 M9 21.5l7 4 7-4" />
    </svg>
    @if (!compact()) {
      <span class="name">{{ appName }}</span>
    }
  `,
  styles: `
    :host {
      align-items: center;
      display: inline-flex;
      gap: var(--space-2);
    }

    .mark {
      flex: none;
      height: var(--space-6);
      width: var(--space-6);

      rect {
        fill: var(--color-primary);
      }

      path {
        fill: none;
        stroke: var(--color-on-primary);
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 2;
      }
    }

    .name {
      font-size: var(--font-size-lg);
      font-weight: 700;
    }
  `,
})
export class LogoComponent {
  readonly compact = input(false);

  protected readonly appName = inject(APP_NAME);
}
