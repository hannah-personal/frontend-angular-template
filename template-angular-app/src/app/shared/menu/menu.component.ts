import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  contentChild,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { ButtonComponent, ButtonVariant } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';
import { moveFocus, PlacementOptions, placePopover, trackPopover } from '../popover/popover';
import { TooltipDirective } from '../tooltip/tooltip.directive';
import { MenuTriggerDirective } from './menu-trigger.directive';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-menu',
  imports: [ButtonComponent, IconComponent, TooltipDirective],
  templateUrl: 'menu.component.html',
  styleUrl: 'menu.component.scss',
  host: { '[class.submenu]': 'submenu()' },
})
export class MenuComponent {
  readonly label = input.required<string>();
  readonly variant = input<ButtonVariant>('secondary');
  readonly icon = input<IconName>();
  readonly align = input<'start' | 'end'>('start');
  readonly side = input<'below' | 'start' | 'end'>('below');
  readonly tooltip = input<string>();
  readonly submenu = input(false, { transform: booleanAttribute });

  protected readonly customTrigger = contentChild(MenuTriggerDirective);

  private readonly trigger = viewChild.required('trigger', { read: ElementRef<HTMLButtonElement> });
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  private readonly document = inject(DOCUMENT);
  protected readonly id = `menu-${nextId++}`;
  protected readonly open = signal(false);
  private stopTracking?: () => void;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
  }

  protected onBeforeToggle(event: Event): void {
    if ((event as ToggleEvent).newState === 'open') {
      this.place();
      return;
    }
    if (this.panel().nativeElement.contains(this.document.activeElement)) {
      this.trigger().nativeElement.focus();
    }
  }

  protected onToggle(event: Event): void {
    const isOpen = (event as ToggleEvent).newState === 'open';
    this.open.set(isOpen);
    if (!isOpen) {
      this.stopTracking?.();
      return;
    }
    this.place();
    this.stopTracking = trackPopover(
      this.trigger().nativeElement,
      this.panel().nativeElement,
      this.placement(),
    );
    this.items()[0]?.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.submenu() && event.key === 'ArrowLeft') {
      this.panel().nativeElement.hidePopover();
      event.stopPropagation();
      return;
    }
    if (moveFocus(event, this.items(), true)) event.stopPropagation();
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    this.panel().nativeElement.showPopover();
  }

  protected onClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('[role="menuitem"]:not([aria-haspopup])')) {
      this.panel().nativeElement.hidePopover();
      this.trigger().nativeElement.focus();
    }
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement, this.placement());
  }

  private placement(): PlacementOptions {
    const side = this.side();
    return { align: this.align(), side: this.submenu() && side === 'below' ? 'end' : side };
  }

  private items(): HTMLElement[] {
    const panel = this.panel().nativeElement;
    return Array.from(
      panel.querySelectorAll<HTMLElement>(
        ':is([role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]):not(:disabled)',
      ),
    ).filter((item) => item.closest('[role="menu"]') === panel);
  }
}
