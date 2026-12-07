import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';

export type ChipVariant = 'neutral' | 'primary' | 'success' | 'info' | 'warning' | 'danger';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-chip',
  imports: [IconComponent],
  template: `
    @if (iconStart(); as icon) {
      <app-icon [name]="icon" />
    }
    <ng-content />
    @if (iconEnd(); as icon) {
      <app-icon [name]="icon" />
    }
  `,
  styleUrl: 'chip.component.scss',
  host: { '[attr.data-variant]': 'variant()' },
})
export class ChipComponent {
  readonly variant = input<ChipVariant>('neutral');
  readonly iconStart = input<IconName>();
  readonly iconEnd = input<IconName>();
}
