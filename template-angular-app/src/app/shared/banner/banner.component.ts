import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonComponent } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';

export type BannerVariant = 'info' | 'success' | 'warning' | 'danger';

const ICONS: Record<BannerVariant, IconName> = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  danger: 'circle-x',
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-banner',
  imports: [ButtonComponent, IconComponent, TranslatePipe],
  templateUrl: 'banner.component.html',
  styleUrl: 'banner.component.scss',
  host: {
    '[attr.data-variant]': 'variant()',
    '[attr.role]': 'variant() === "danger" ? "alert" : "status"',
  },
})
export class BannerComponent {
  readonly variant = input<BannerVariant>('info');
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly dismissed = output();

  protected readonly icon = computed(() => ICONS[this.variant()]);
}
