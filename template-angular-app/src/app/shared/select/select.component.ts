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

import { connectFormField, FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { moveFocus, placePopover, trackPopover } from '../popover/popover';

export type SelectOption<T> = { value: T } & ({ labelKey: string } | { label: string });

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-select',
  imports: [IconComponent, TranslatePipe],
  templateUrl: 'select.component.html',
  styleUrl: 'select.component.scss',
  host: { '[class.in-form-field]': '!!field' },
})
export class SelectComponent<T> {
  readonly options = input.required<SelectOption<T>[]>();
  readonly value = model<T | null>(null);
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  protected readonly id = `select-${nextId++}`;
  protected readonly selected = computed(
    () => this.options().find((option) => option.value === this.value()) ?? null,
  );

  protected readonly field = inject(FORM_FIELD, { optional: true });
  protected readonly labelledBy = computed(
    () => `${this.field?.labelId ?? `${this.id}-label`} ${this.id}-summary`,
  );
  private stopTracking?: () => void;

  constructor() {
    connectFormField(() => this.trigger().nativeElement);
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
  }

  protected labelKey(option: SelectOption<T>): string | null {
    return 'labelKey' in option ? option.labelKey : null;
  }

  protected text(option: SelectOption<T>): string {
    return 'label' in option ? option.label : '';
  }

  protected choose(option: SelectOption<T>): void {
    this.value.set(option.value);
    this.panel().nativeElement.hidePopover();
    this.trigger().nativeElement.focus();
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    this.panel().nativeElement.showPopover();
  }

  protected onBeforeToggle(event: Event): void {
    if ((event as ToggleEvent).newState === 'open') this.place();
  }

  protected onToggle(event: Event): void {
    if ((event as ToggleEvent).newState !== 'open') {
      this.stopTracking?.();
      return;
    }
    this.place();
    this.stopTracking = trackPopover(this.trigger().nativeElement, this.panel().nativeElement);
    const items = this.items();
    (items.find((item) => item.getAttribute('aria-selected') === 'true') ?? items[0])?.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const items = this.items();
    if (moveFocus(event, items) || event.key.length !== 1 || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLocaleLowerCase();
    const start = items.indexOf(document.activeElement as HTMLElement) + 1;
    const match = [...items.slice(start), ...items.slice(0, start)].find((item) =>
      item.textContent?.trim().toLocaleLowerCase().startsWith(key),
    );
    match?.focus();
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement);
  }

  private items(): HTMLElement[] {
    return Array.from(this.panel().nativeElement.querySelectorAll('[role="option"]'));
  }
}
