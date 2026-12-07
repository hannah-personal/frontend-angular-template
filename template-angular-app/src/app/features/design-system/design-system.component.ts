import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import {
  MODE_LABELS,
  MODES,
  Theme,
  THEME_LABELS,
  THEMES,
  ThemeService,
} from '../../core/themes/theme.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { ButtonGroupComponent } from '../../shared/button-group/button-group.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { SelectComponent, SelectOption } from '../../shared/select/select.component';
import { TabLinkComponent, TabNavComponent } from '../../shared/tabs/tab-nav.component';
import { DesignSystemState } from './design-system-state';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-design-system',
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
  providers: [DesignSystemState],
  styleUrl: 'design-system.component.scss',
  templateUrl: 'design-system.component.html',
})
export class DesignSystemComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly state = inject(DesignSystemState);
  protected readonly modes = MODES;
  protected readonly themes = THEMES;
  protected readonly modeLabels = MODE_LABELS;
  protected readonly pages = [
    { path: 'tokens', labelKey: 'pages.designSystem.nav.tokens' },
    { path: 'layout', labelKey: 'pages.designSystem.nav.layout' },
    { path: 'actions', labelKey: 'pages.designSystem.nav.actions' },
    { path: 'forms', labelKey: 'pages.designSystem.nav.forms' },
    { path: 'feedback', labelKey: 'pages.designSystem.nav.feedback' },
    { path: 'data', labelKey: 'pages.designSystem.nav.data' },
  ];

  protected readonly themeOptions: SelectOption<Theme>[] = THEMES.map((theme) => ({
    value: theme,
    labelKey: THEME_LABELS[theme],
  }));

  protected setTheme(theme: Theme | null): void {
    if (theme) this.themeService.theme.set(theme);
  }
}
