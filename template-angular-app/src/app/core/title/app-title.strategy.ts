import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, of, switchMap } from 'rxjs';

import { APP_NAME } from './app-name.token';

@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  private readonly appName = inject(APP_NAME);
  private readonly title = inject(Title);
  private readonly translate = inject(TranslateService);
  private readonly pageKey = new BehaviorSubject<string | undefined>(undefined);

  constructor() {
    super();
    this.pageKey
      .pipe(
        switchMap((key) => (key ? this.translate.stream(key) : of(undefined))),
        takeUntilDestroyed(),
      )
      .subscribe((page) => this.title.setTitle(page ? `${this.appName} | ${page}` : this.appName));
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.pageKey.next(this.buildTitle(snapshot));
  }
}
