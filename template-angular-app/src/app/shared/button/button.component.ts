import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SpinnerComponent } from '../spinner/spinner.component';

export type ButtonVariant =
  'primary' | 'secondary' | 'danger' | 'success' | 'info' | 'warning' | 'ghost';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[appButton], a[appButton]',
  imports: [SpinnerComponent],
  template: `
    <span class="content"><ng-content /></span>
    @if (loading()) {
      <app-spinner decorative class="spinner" />
    }
  `,
  styleUrl: 'button.component.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.aria-busy]': 'loading() || null',
  },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly loading = input(false, { transform: booleanAttribute });
}
