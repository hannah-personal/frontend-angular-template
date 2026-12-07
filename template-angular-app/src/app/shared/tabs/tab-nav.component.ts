import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLinkActive } from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'nav[appTabNav]',
  template: '<ng-content />',
  styleUrl: 'tab-nav.component.scss',
})
export class TabNavComponent {}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'a[appTabLink]',
  template: '<ng-content />',
  styleUrl: 'tab-link.component.scss',
  hostDirectives: [RouterLinkActive],
})
export class TabLinkComponent {
  constructor() {
    inject(RouterLinkActive).ariaCurrentWhenActive = 'page';
  }
}
