import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

import { IconComponent } from '../icon/icon.component';
import { FORM_FIELD, FormFieldContext } from './form-field-context';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-form-field',
  imports: [IconComponent],
  templateUrl: 'form-field.component.html',
  styleUrl: 'form-field.component.scss',
  providers: [{ provide: FORM_FIELD, useExisting: FormFieldComponent }],
  host: { '[class.inline]': 'inline()' },
})
export class FormFieldComponent implements FormFieldContext {
  readonly label = input.required<string>();
  readonly hint = input<string>();
  readonly error = input<string>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly inline = input(false, { transform: booleanAttribute });

  private readonly id = `form-field-${nextId++}`;
  readonly controlId = `${this.id}-control`;
  readonly labelId = `${this.id}-label`;
  protected readonly hintId = `${this.id}-hint`;
  protected readonly errorId = `${this.id}-error`;

  readonly invalid = computed(() => !!this.error());
  readonly describedBy = computed(
    () =>
      [this.error() && this.errorId, this.hint() && this.hintId].filter(Boolean).join(' ') || null,
  );
}
