import { Injectable } from '@angular/core';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { from, map, Observable } from 'rxjs';

@Injectable()
export class BundledTranslateLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    return from(import(`../../../i18n/${lang}.json`)).pipe(
      map((module: { default: TranslationObject }) => module.default),
    );
  }
}
