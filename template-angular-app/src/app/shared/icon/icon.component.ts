import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';

import { IconName, ICONS } from './icons';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-icon',
  imports: [LucideDynamicIcon],
  template: `<svg [lucideIcon]="icon()" [title]="label()"></svg>`,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }

    svg {
      width: 1em;
      height: 1em;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly label = input<string>();

  protected readonly icon = computed(() => ICONS[this.name()]);
}
