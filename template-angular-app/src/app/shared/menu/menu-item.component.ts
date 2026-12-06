import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[appMenuItem]',
  template: '<ng-content />',
  styleUrl: 'menu-item.component.scss',
  host: { role: 'menuitem', tabindex: '-1', type: 'button' },
})
export class MenuItemComponent {}
