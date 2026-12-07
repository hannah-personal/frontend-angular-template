import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-design-system-tokens',
  imports: [DemoPanelsComponent, TranslatePipe],
  styleUrl: 'tokens.component.scss',
  templateUrl: 'tokens.component.html',
})
export class TokensComponent {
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
  protected readonly controlTokens = '--control-width × --control-height';

  protected cssVar(token: string): string {
    return `var(${token})`;
  }
}
