import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { IconComponent } from '../icon/icon.component';
import { attachTooltip } from '../tooltip/attach-tooltip';

export type AvatarSize = 'sm' | 'md' | 'lg';

const COLOURS = ['primary', 'success', 'info', 'warning', 'danger'] as const;

let nextId = 0;

function hash(text: string): number {
  let value = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    value = Math.imul(value ^ text.charCodeAt(i), 0x01000193);
  }
  return value >>> 0;
}

export function initialsOf(name: string): string {
  const words = name.split(/\s+/).filter((word) => /^\p{L}/u.test(word));
  if (!words.length) return '';
  const first = [...words[0]][0];
  const last = words.length > 1 ? [...words[words.length - 1]][0] : '';
  return (first + last).toLocaleUpperCase();
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-avatar, button[appAvatar], a[appAvatar]',
  imports: [IconComponent, TranslatePipe],
  templateUrl: 'avatar.component.html',
  styleUrl: 'avatar.component.scss',
  host: {
    '[attr.data-size]': 'size()',
    '[attr.data-colour]': 'colour()',
    '[attr.role]': 'interactive ? null : "img"',
    '[attr.aria-labelledby]': 'interactive ? null : labelId',
    '[attr.tabindex]': '!interactive && tip() ? 0 : null',
  },
})
export class AvatarComponent {
  readonly name = input<string>();
  readonly size = input<AvatarSize>('md');
  readonly showName = input(false, { transform: booleanAttribute });

  protected readonly interactive =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.localName !== 'app-avatar';
  protected readonly labelId = `avatar-label-${nextId++}`;
  protected readonly trimmedName = computed(() => this.name()?.trim() ?? '');
  protected readonly initials = computed(() => initialsOf(this.trimmedName()));
  protected readonly tip = computed(() => (this.showName() ? this.trimmedName() : ''));
  protected readonly colour = computed(() => {
    const name = this.trimmedName().toLocaleLowerCase();
    return name ? COLOURS[hash(name) % COLOURS.length] : null;
  });

  constructor() {
    attachTooltip(this.tip, { describe: false });
  }
}
