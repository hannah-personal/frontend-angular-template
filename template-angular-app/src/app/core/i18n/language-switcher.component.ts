import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SelectComponent } from '../../shared/select/select.component';
import { Language, LANGUAGES, LanguageService } from './language.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-language-switcher',
  imports: [TranslatePipe, SelectComponent],
  templateUrl: 'language-switcher.component.html',
})
export class LanguageSwitcherComponent {
  protected readonly languageService = inject(LanguageService);
  protected readonly languages = LANGUAGES.map((code) => ({
    code,
    name: new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code,
  }));

  protected select(code: string): void {
    void this.languageService.select(code as Language);
  }
}
