import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { IconComponent } from '../icon/icon.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[appMenuItem]',
  imports: [IconComponent],
  template: `
    @if (checked() !== undefined) {
      <app-icon name="check" class="check" [class.off]="!checked()" />
    }
    <ng-content />
  `,
  styleUrl: 'menu-item.component.scss',
  host: {
    '[attr.role]': 'checked() === undefined ? "menuitem" : "menuitemcheckbox"',
    '[attr.aria-checked]': 'checked() ?? null',
    tabindex: '-1',
    type: 'button',
  },
})
export class MenuItemComponent {
  readonly checked = input<boolean>();
}
