import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { NotificationService } from '../../../core/notifications/notification.service';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { CardComponent } from '../../../shared/card/card.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-token-showcase',
  imports: [ButtonComponent, CardComponent, ButtonGroupComponent, TranslatePipe],
  styleUrl: 'token-showcase.component.scss',
  templateUrl: 'token-showcase.component.html',
  host: { '[style.color-scheme]': 'scheme()' },
})
export class TokenShowcaseComponent {
  readonly scheme = input<'light' | 'dark'>();

  protected readonly notifications = inject(NotificationService);

  protected readonly colors = [
    '--color-bg',
    '--color-surface',
    '--color-text',
    '--color-text-muted',
    '--color-border',
    '--color-focus',
    '--color-primary',
    '--color-on-primary',
    '--color-danger',
    '--color-on-danger',
    '--color-success',
    '--color-on-success',
    '--color-info',
    '--color-on-info',
    '--color-warning',
    '--color-on-warning',
  ];
  protected readonly spaces = [
    '--space-1',
    '--space-2',
    '--space-3',
    '--space-4',
    '--space-5',
    '--space-6',
  ];
  protected readonly fontSizes = [
    { token: '--font-size-sm', display: false },
    { token: '--font-size-md', display: false },
    { token: '--font-size-lg', display: false },
    { token: '--font-size-xl', display: false },
    { token: '--font-size-display', display: true },
  ];
  protected readonly displaySample = 'Aa';
  protected readonly radiusToken = '--radius';
  protected readonly shadowToken = '--shadow';

  protected cssVar(token: string): string {
    return `var(${token})`;
  }
}
