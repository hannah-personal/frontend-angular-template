import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

import { IconComponent } from '../icon/icon.component';
import { FORM_GROUP, FormGroupContext } from './form-field-context';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-form-group',
  imports: [IconComponent],
  templateUrl: 'form-group.component.html',
  styleUrl: 'form-group.component.scss',
  providers: [{ provide: FORM_GROUP, useExisting: FormGroupComponent }],
})
export class FormGroupComponent implements FormGroupContext {
  readonly label = input.required<string>();
  readonly hint = input<string>();
  readonly error = input<string>();
  readonly required = input(false, { transform: booleanAttribute });

  private readonly id = `form-group-${nextId++}`;
  protected readonly hintId = `${this.id}-hint`;
  protected readonly errorId = `${this.id}-error`;
  readonly invalid = computed(() => !!this.error());
  protected readonly describedBy = computed(
    () =>
      [this.error() && this.errorId, this.hint() && this.hintId].filter(Boolean).join(' ') || null,
  );
}
