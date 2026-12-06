import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MODES, Theme, THEMES, ThemeService } from '../../core/themes/theme.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { ButtonGroupComponent } from '../../shared/button-group/button-group.component';
import { TokenShowcaseComponent } from './token-showcase/token-showcase.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo',
  imports: [RouterLink, ButtonComponent, TokenShowcaseComponent, ButtonGroupComponent],
  styleUrl: 'style-demo.component.scss',
  templateUrl: 'style-demo.component.html',
})
export class StyleDemoComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly modes = MODES;
  protected readonly themes = THEMES;
  protected readonly split = signal(false);

  protected setTheme(value: string): void {
    this.themeService.theme.set(value as Theme);
  }
}
