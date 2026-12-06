import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { connectFormField, FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';

export type SelectOption<T> = { value: T } & ({ labelKey: string } | { label: string });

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

  protected readonly field = inject(FORM_FIELD, { optional: true });
  private readonly select = viewChild.required<ElementRef<HTMLSelectElement>>('select');

  constructor() {
    connectFormField(() => this.select().nativeElement);
  }

  protected labelKey(option: SelectOption<T>): string | null {
    return 'labelKey' in option ? option.labelKey : null;
  }

  protected text(option: SelectOption<T>): string {
    return 'label' in option ? option.label : '';
  }

  protected onChange(index: string): void {
    this.value.set(this.options()[Number(index)]?.value ?? null);
  }
}
