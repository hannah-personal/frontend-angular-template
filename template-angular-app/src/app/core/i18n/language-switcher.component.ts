import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SelectComponent, SelectOption } from '../../shared/select/select.component';
import { Language, LANGUAGES, LanguageService } from './language.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-language-switcher',
  imports: [TranslatePipe, SelectComponent],
  templateUrl: 'language-switcher.component.html',
})
export class LanguageSwitcherComponent {
  protected readonly languageService = inject(LanguageService);
  protected readonly options: SelectOption<Language>[] = LANGUAGES.map((code) => ({
    value: code,
    label: new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code,
  }));

  protected select(language: Language | null): void {
    if (language) void this.languageService.select(language);
  }
}
