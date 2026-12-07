import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
} from '@angular/core';

import { IconComponent } from '../icon/icon.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[appMenuItem], a[appMenuItem]',
  imports: [IconComponent],
  template: `
    @if (checked() !== undefined) {
      <app-icon name="check" class="check" [class.off]="!checked()" />
    }
    <ng-content />
  `,
  styleUrl: 'menu-item.component.scss',
  host: {
    '[attr.role]': 'role()',
    '[attr.aria-checked]': 'checked() ?? null',
    '[attr.type]': 'isButton ? "button" : null',
    tabindex: '-1',
  },
})
export class MenuItemComponent {
  readonly checked = input<boolean>();
  readonly radio = input(false, { transform: booleanAttribute });

  protected readonly isButton =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.localName === 'button';

  protected role(): string {
    if (this.checked() === undefined) return 'menuitem';
    return this.radio() ? 'menuitemradio' : 'menuitemcheckbox';
  }
}
