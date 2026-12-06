import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

import { APP_NAME } from './app-name.token';

@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  private readonly appName = inject(APP_NAME);
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const page = this.buildTitle(snapshot);
    this.title.setTitle(page ? `${this.appName} | ${page}` : this.appName);
  }
}
