import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { ButtonComponent, ButtonVariant } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';
import { moveFocus, placePopover, trackPopover } from '../popover/popover';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-menu',
  imports: [ButtonComponent, IconComponent],
  templateUrl: 'menu.component.html',
  styleUrl: 'menu.component.scss',
})
export class MenuComponent {
  readonly label = input.required<string>();
  readonly variant = input<ButtonVariant>('secondary');
  readonly icon = input<IconName>();
  readonly align = input<'start' | 'end'>('start');

  private readonly trigger = viewChild.required('trigger', { read: ElementRef<HTMLButtonElement> });
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  protected readonly id = `menu-${nextId++}`;
  protected readonly open = signal(false);
  private stopTracking?: () => void;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
  }

  protected onBeforeToggle(event: Event): void {
    if ((event as ToggleEvent).newState === 'open') this.place();
  }

  protected onToggle(event: Event): void {
    const isOpen = (event as ToggleEvent).newState === 'open';
    this.open.set(isOpen);
    if (!isOpen) {
      this.stopTracking?.();
      return;
    }
    this.place();
    this.stopTracking = trackPopover(this.trigger().nativeElement, this.panel().nativeElement, {
      align: this.align(),
    });
    this.items()[0]?.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    moveFocus(event, this.items(), true);
  }

  protected onClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('[role="menuitem"]')) {
      this.panel().nativeElement.hidePopover();
      this.trigger().nativeElement.focus();
    }
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement, { align: this.align() });
  }

  private items(): HTMLElement[] {
    return Array.from(
      this.panel().nativeElement.querySelectorAll<HTMLElement>(
        ':is([role="menuitem"], [role="menuitemcheckbox"]):not(:disabled)',
      ),
    );
  }
}
