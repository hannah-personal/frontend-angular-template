import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { CardComponent } from '../../../shared/card/card.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-token-showcase',
  imports: [ButtonComponent, CardComponent, ButtonGroupComponent],
  styleUrl: 'token-showcase.component.scss',
  templateUrl: 'token-showcase.component.html',
  host: { '[style.color-scheme]': 'scheme()' },
})
export class TokenShowcaseComponent {
  readonly scheme = input<'light' | 'dark'>();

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
    { token: '--font-size-sm', sample: 'The quick brown fox' },
    { token: '--font-size-md', sample: 'The quick brown fox' },
    { token: '--font-size-lg', sample: 'The quick brown fox' },
    { token: '--font-size-xl', sample: 'The quick brown fox' },
    { token: '--font-size-display', sample: 'Aa' },
  ];

  protected cssVar(token: string): string {
    return `var(${token})`;
  }
}
