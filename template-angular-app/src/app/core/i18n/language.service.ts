import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { readStored, writeStored } from '../storage/local-storage';

export const LANGUAGES = ['en', 'de'] as const;
export type Language = (typeof LANGUAGES)[number];

export function languageName(language: Language): string {
  return new Intl.DisplayNames([language], { type: 'language' }).of(language) ?? language;
}

const DEFAULT_LANGUAGE: Language = 'en';
const STORAGE_KEY = 'app.language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly translate = inject(TranslateService);

  readonly language = signal<Language>(
    readStored(STORAGE_KEY, LANGUAGES) ?? this.browserLanguage() ?? DEFAULT_LANGUAGE,
  );

  load(): Promise<void> {
    return this.apply(this.language());
  }

  async select(language: Language): Promise<void> {
    await this.apply(language);
    writeStored(STORAGE_KEY, language);
  }

  private async apply(language: Language): Promise<void> {
    await firstValueFrom(this.translate.use(language));
    this.language.set(language);
    this.root.lang = language;
  }

  private browserLanguage(): Language | undefined {
    const browser = this.translate.getBrowserLang();
    return LANGUAGES.find((language) => language === browser);
  }
}
