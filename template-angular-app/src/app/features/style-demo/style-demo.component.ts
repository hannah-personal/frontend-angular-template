import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { Mode, MODES, Theme, THEMES, ThemeService } from '../../core/themes/theme.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { ButtonGroupComponent } from '../../shared/button-group/button-group.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { SelectComponent, SelectOption } from '../../shared/select/select.component';
import { TabLinkComponent, TabNavComponent } from '../../shared/tabs/tab-nav.component';
import { StyleDemoState } from './style-demo-state';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo',
  imports: [
    RouterLink,
    RouterOutlet,
    ButtonComponent,
    ButtonGroupComponent,
    CheckboxComponent,
    TranslatePipe,
    SelectComponent,
    TabLinkComponent,
    TabNavComponent,
  ],
  providers: [StyleDemoState],
  styleUrl: 'style-demo.component.scss',
  templateUrl: 'style-demo.component.html',
})
export class StyleDemoComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly state = inject(StyleDemoState);
  protected readonly modes = MODES;
  protected readonly themes = THEMES;
  protected readonly modeLabels: Record<Mode, string> = {
    system: 'pages.styleDemo.modes.system',
    light: 'pages.styleDemo.modes.light',
    dark: 'pages.styleDemo.modes.dark',
  };
  protected readonly themeLabels: Record<Theme, string> = {
    default: 'pages.styleDemo.themes.default',
  };
  protected readonly pages = [
    { path: 'tokens', labelKey: 'pages.styleDemo.nav.tokens' },
    { path: 'layout', labelKey: 'pages.styleDemo.nav.layout' },
    { path: 'actions', labelKey: 'pages.styleDemo.nav.actions' },
    { path: 'forms', labelKey: 'pages.styleDemo.nav.forms' },
    { path: 'feedback', labelKey: 'pages.styleDemo.nav.feedback' },
    { path: 'data', labelKey: 'pages.styleDemo.nav.data' },
  ];

  protected readonly themeOptions: SelectOption<Theme>[] = THEMES.map((theme) => ({
    value: theme,
    labelKey: this.themeLabels[theme],
  }));

  protected setTheme(theme: Theme | null): void {
    if (theme) this.themeService.theme.set(theme);
  }
}
