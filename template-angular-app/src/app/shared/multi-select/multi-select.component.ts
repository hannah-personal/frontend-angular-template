import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { CheckboxComponent } from '../checkbox/checkbox.component';
import { IconComponent } from '../icon/icon.component';

export interface MultiSelectOption<T> {
  value: T;
  labelKey: string;
}

const PANEL_OFFSET = 4;

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-multi-select',
  imports: [CheckboxComponent, IconComponent, TranslatePipe],
  templateUrl: 'multi-select.component.html',
  styleUrl: 'multi-select.component.scss',
})
export class MultiSelectComponent<T> {
  readonly options = input.required<MultiSelectOption<T>[]>();
  readonly value = model<T[]>([]);
  readonly label = input.required<string>();
  readonly placeholder = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  protected readonly id = `multi-select-${nextId++}`;
  protected readonly selected = computed(() =>
    this.options().filter((option) => this.value().includes(option.value)),
  );

  private readonly reposition = () => this.position();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTracking());
  }

  protected isSelected(option: MultiSelectOption<T>): boolean {
    return this.value().includes(option.value);
  }

  protected toggle(option: MultiSelectOption<T>): void {
    this.value.update((value) =>
      value.includes(option.value)
        ? value.filter((item) => item !== option.value)
        : [...value, option.value],
    );
  }

  protected onBeforeToggle(event: Event): void {
    if ((event as ToggleEvent).newState === 'open') this.position();
  }

  protected onToggle(event: Event): void {
    if ((event as ToggleEvent).newState !== 'open') {
      this.stopTracking();
      return;
    }
    this.position();
    window.addEventListener('scroll', this.reposition, true);
    window.addEventListener('resize', this.reposition);
    this.checkboxes()[0]?.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const boxes = this.checkboxes();
    const current = boxes.indexOf(document.activeElement as HTMLInputElement);
    const target = {
      ArrowDown: Math.min(current + 1, boxes.length - 1),
      ArrowUp: Math.max(current - 1, 0),
      Home: 0,
      End: boxes.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    boxes[target]?.focus();
  }

  private position(): void {
    const trigger = this.trigger().nativeElement.getBoundingClientRect();
    const panel = this.panel().nativeElement;
    panel.style.minWidth = `${trigger.width}px`;

    const spaceBelow = window.innerHeight - trigger.bottom;
    const fitsBelow = spaceBelow >= panel.offsetHeight + PANEL_OFFSET;
    const top =
      fitsBelow || trigger.top < spaceBelow
        ? trigger.bottom + PANEL_OFFSET
        : trigger.top - panel.offsetHeight - PANEL_OFFSET;
    const left = Math.max(
      PANEL_OFFSET,
      Math.min(trigger.left, window.innerWidth - panel.offsetWidth - PANEL_OFFSET),
    );
    panel.style.top = `${top}px`;
    panel.style.left = `${left}px`;
  }

  private stopTracking(): void {
    window.removeEventListener('scroll', this.reposition, true);
    window.removeEventListener('resize', this.reposition);
  }

  private checkboxes(): HTMLInputElement[] {
    return Array.from(this.panel().nativeElement.querySelectorAll('input[type="checkbox"]'));
  }
}
