import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { Mode, MODES, Theme, THEMES, ThemeService } from '../../core/themes/theme.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { ButtonGroupComponent } from '../../shared/button-group/button-group.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { SelectComponent } from '../../shared/select/select.component';
import { TokenShowcaseComponent } from './token-showcase/token-showcase.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo',
  imports: [
    RouterLink,
    ButtonComponent,
    TokenShowcaseComponent,
    ButtonGroupComponent,
    CheckboxComponent,
    TranslatePipe,
    SelectComponent,
  ],
  styleUrl: 'style-demo.component.scss',
  templateUrl: 'style-demo.component.html',
})
export class StyleDemoComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly modes = MODES;
  protected readonly themes = THEMES;
  protected readonly split = signal(false);
  protected readonly modeLabels: Record<Mode, string> = {
    system: 'pages.styleDemo.modes.system',
    light: 'pages.styleDemo.modes.light',
    dark: 'pages.styleDemo.modes.dark',
  };
  protected readonly themeLabels: Record<Theme, string> = {
    default: 'pages.styleDemo.themes.default',
  };

  protected setTheme(value: string): void {
    this.themeService.theme.set(value as Theme);
  }
}
