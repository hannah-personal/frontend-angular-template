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
import { connectFormField, FORM_FIELD, ISOLATE_FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { moveFocus, placePopover, trackPopover } from '../popover/popover';

export interface MultiSelectOption<T> {
  value: T;
  labelKey: string;
}

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-multi-select',
  imports: [CheckboxComponent, IconComponent, TranslatePipe],
  templateUrl: 'multi-select.component.html',
  styleUrl: 'multi-select.component.scss',
  viewProviders: [ISOLATE_FORM_FIELD],
  host: { '[class.in-form-field]': '!!field' },
})
export class MultiSelectComponent<T> {
  readonly options = input.required<MultiSelectOption<T>[]>();
  readonly value = model<T[]>([]);
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  protected readonly id = `multi-select-${nextId++}`;
  protected readonly selected = computed(() =>
    this.options().filter((option) => this.value().includes(option.value)),
  );

  protected readonly field = inject(FORM_FIELD, { optional: true, skipSelf: true });
  protected readonly labelledBy = computed(
    () => `${this.field?.labelId ?? `${this.id}-label`} ${this.id}-summary`,
  );
  private stopTracking?: () => void;

  constructor() {
    connectFormField(() => this.trigger().nativeElement, { skipSelf: true });
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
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
    if ((event as ToggleEvent).newState === 'open') this.place();
  }

  protected onToggle(event: Event): void {
    if ((event as ToggleEvent).newState !== 'open') {
      this.stopTracking?.();
      return;
    }
    this.place();
    this.stopTracking = trackPopover(this.trigger().nativeElement, this.panel().nativeElement);
    this.checkboxes()[0]?.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    moveFocus(event, this.checkboxes());
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement);
  }

  private checkboxes(): HTMLInputElement[] {
    return Array.from(this.panel().nativeElement.querySelectorAll('input[type="checkbox"]'));
  }
}
