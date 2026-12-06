import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { PreloadAllModules, provideRouter, TitleStrategy, withPreloading } from '@angular/router';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';

import { routes } from './app.routes';
import { provideInputModality } from './core/accessibility/input-modality';
import { BundledTranslateLoader } from './core/i18n/bundled-translate.loader';
import { LanguageService } from './core/i18n/language.service';
import { provideNotifications } from './core/notifications/notification.config';
import { AppTitleStrategy } from './core/title/app-title.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideTranslateService({
      fallbackLang: 'en',
      loader: provideTranslateLoader(BundledTranslateLoader),
    }),
    provideAppInitializer(() => inject(LanguageService).load()),
    provideNotifications(),
    provideInputModality(),
    { provide: TitleStrategy, useClass: AppTitleStrategy },
  ],
};
