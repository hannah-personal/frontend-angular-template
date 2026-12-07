import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, map, startWith } from 'rxjs';

import { AvatarComponent } from '../../../shared/avatar/avatar.component';
import { BreadcrumbsComponent } from '../../../shared/breadcrumbs/breadcrumbs.component';
import { ButtonComponent } from '../../../shared/button/button.component';
import { IconComponent } from '../../../shared/icon/icon.component';
import { MenuComponent } from '../../../shared/menu/menu.component';
import { MenuItemComponent } from '../../../shared/menu/menu-item.component';
import { MenuTriggerDirective } from '../../../shared/menu/menu-trigger.directive';
import { Language, languageName, LANGUAGES, LanguageService } from '../../i18n/language.service';
import {
  Mode,
  MODE_LABELS,
  MODES,
  Theme,
  THEME_LABELS,
  THEMES,
  ThemeService,
} from '../../themes/theme.service';
import { routeBreadcrumbs } from './route-breadcrumbs';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header',
  imports: [
    AvatarComponent,
    BreadcrumbsComponent,
    ButtonComponent,
    IconComponent,
    MenuComponent,
    MenuItemComponent,
    MenuTriggerDirective,
    TranslatePipe,
  ],
  styleUrl: 'header.component.scss',
  templateUrl: 'header.component.html',
})
export class HeaderComponent {
  readonly menuExpanded = input(false);
  readonly menuToggle = output<void>();

  protected readonly themeService = inject(ThemeService);
  protected readonly languageService = inject(LanguageService);
  private readonly router = inject(Router);

  protected readonly breadcrumbs = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => routeBreadcrumbs(this.router.routerState.snapshot.root)),
    ),
    { initialValue: [] },
  );
  protected readonly currentPage = computed(() => this.breadcrumbs().slice(-1));

  protected readonly languages = LANGUAGES.map((value) => ({ value, label: languageName(value) }));
  protected readonly modes = MODES;
  protected readonly modeLabels = MODE_LABELS;
  protected readonly themes = THEMES;
  protected readonly themeLabels = THEME_LABELS;

  protected selectLanguage(language: Language): void {
    void this.languageService.select(language);
  }

  protected selectMode(mode: Mode): void {
    this.themeService.mode.set(mode);
  }

  protected selectTheme(theme: Theme): void {
    this.themeService.theme.set(theme);
  }
}
