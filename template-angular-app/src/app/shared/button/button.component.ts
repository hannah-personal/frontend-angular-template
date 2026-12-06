import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type ButtonVariant =
  'primary' | 'secondary' | 'danger' | 'success' | 'info' | 'warning' | 'ghost';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[appButton], a[appButton]',
  template: '<ng-content />',
  styleUrl: 'button.component.scss',
  host: { '[attr.data-variant]': 'variant()' },
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
}
