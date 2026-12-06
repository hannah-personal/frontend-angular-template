import { effect, inject, InjectionToken, Signal } from '@angular/core';

export interface FormFieldContext {
  readonly controlId: string;
  readonly labelId: string;
  readonly describedBy: Signal<string | null>;
  readonly invalid: Signal<boolean>;
  readonly required: Signal<boolean>;
}

export interface FormGroupContext {
  readonly invalid: Signal<boolean>;
}

export const FORM_FIELD = new InjectionToken<FormFieldContext | null>('FORM_FIELD');
export const FORM_GROUP = new InjectionToken<FormGroupContext | null>('FORM_GROUP');

export const ISOLATE_FORM_FIELD = [
  { provide: FORM_FIELD, useValue: null },
  { provide: FORM_GROUP, useValue: null },
];

export function connectFormField(
  element: () => HTMLElement | undefined,
  options: { skipSelf?: boolean } = {},
): void {
  const field = inject(FORM_FIELD, { optional: true, skipSelf: options.skipSelf });
  const group = inject(FORM_GROUP, { optional: true, skipSelf: options.skipSelf });
  if (!field && !group) return;

  effect(() => {
    const el = element();
    if (!el) return;
    if (field) {
      el.id = field.controlId;
      el.classList.add('in-form-field');
      setAttribute(el, 'aria-describedby', field.describedBy());
      setAttribute(el, 'aria-required', field.required() ? 'true' : null);
    }
    setAttribute(el, 'aria-invalid', (field ?? group)?.invalid() ? 'true' : null);
  });
}

function setAttribute(el: HTMLElement, name: string, value: string | null): void {
  if (value === null) el.removeAttribute(name);
  else el.setAttribute(name, value);
}
