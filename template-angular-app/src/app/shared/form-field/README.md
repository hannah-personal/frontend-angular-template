# Forms

Form controls are native elements (`<input>`, `<textarea>`, checkboxes, radios) or small components built on them. `app-select` is the exception: it is a button that opens a listbox panel, because a native `<select>` list can't be styled in every browser. Wrap each one in `app-form-field`, or a set of radios or checkboxes in `app-form-group`, for its label, hint and error. There's a working example of every control at `/design-system/forms`.

## A field

```html
<app-form-field
  required
  [label]="'pages.signup.email' | translate"
  [hint]="'pages.signup.emailHint' | translate"
  [error]="emailError() | translate"
>
  <input appInput type="email" />
</app-form-field>
```

The control picks up everything from the field around it, with nothing to wire up:

- its `id`, so the field's `<label>` points at it
- `aria-describedby`, pointing at the hint and the error
- `aria-required` when the field is `required`, which also shows an asterisk
- `aria-invalid` while there's an error

All text inputs are translated text. One field holds one control.

### Errors

A field doesn't validate anything. It shows the `error` it's given, and a non-empty `error` is what marks the control invalid. The page decides when a value is wrong and passes the message, or `undefined` once it's fine:

```html
[error]="submitted() && !email() ? ('pages.signup.emailRequired' | translate) : undefined"
```

Show errors after the user has had a chance to fill the field in, such as on submit or when it loses focus, not while they're still typing.

### Single checkboxes and switches

Add `inline` to put the label beside the control instead of above it:

```html
<app-form-field inline [label]="'pages.signup.terms' | translate">
  <input type="checkbox" appCheckbox />
</app-form-field>
```

## A group

Radios, and lists of checkboxes, share one label. `app-form-group` puts them in a `<fieldset>` with the label as its `<legend>`:

```html
<app-form-group required [label]="'pages.order.delivery' | translate" [error]="deliveryError()">
  @for (option of deliveryOptions; track option.value) {
  <label>
    <input type="radio" appRadio name="delivery" [value]="option.value" />
    {{ option.labelKey | translate }}
  </label>
  }
</app-form-group>
```

Each option keeps its own `<label>`. The group adds the hint and error, describes the fieldset with them, and marks every control in it invalid while there's an error.

## Without a field

A control outside a field needs its own accessible name. Native elements take an `aria-label`; the components take a `label` input:

```html
<input appInput type="search" [attr.aria-label]="'pages.items.search' | translate" />
<app-select [label]="'pages.items.sort' | translate" [options]="sortOptions" [(value)]="sort" />
```

## Dates and times

`app-date-picker`, `app-date-range-picker` and `app-time-picker` hold their values as ISO strings, so they compare, sort and store without time zone surprises:

| Picker                  | Value                                        |
| ----------------------- | -------------------------------------------- |
| `app-date-picker`       | `'2026-12-06'` or `null`                     |
| `app-date-range-picker` | `{ start: '2026-12-01', end: '2026-12-06' }` |
| `app-time-picker`       | `'14:30'` or `null`                          |

They show the value in the current language's format, and the calendar starts the week on that language's first day. The date pickers take `min` and `max` as ISO dates; the time picker takes `minuteStep` (5 by default).

To work with the values, use the helpers rather than `new Date('2026-12-06')`, which reads the date as UTC and can land on the day before:

- `shared/calendar/iso-date.ts`: `today()`, `toIsoDate(date)`, `fromIsoDate(iso)`, `addDays`, `addMonths`
- `shared/time-picker/iso-time.ts`: `toIsoTime(hours, minutes)`, `parseIsoTime(time)`, `formatTime(time, locale)`, `nowRounded(step)`

## Making a new control

A new control joins in by calling `connectFormField()` in its constructor with the element that should get the `id` and ARIA attributes:

```ts
constructor() {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  connectFormField(() => host);
}
```

For a component whose focusable element is inside its own template, pass that element, as `app-select` does with its trigger button. Inside a field it gets the `in-form-field` class, so it can fill the field's width. To tell whether it's in a field, for example to drop its own `label`, inject `FORM_FIELD` with `{ optional: true }`.

A control that contains other controls, like the multi-select's checkboxes or a picker's inputs, has to stop those from connecting to the outer field too. Copy the pattern from `app-multi-select`:

```ts
@Component({
  viewProviders: [ISOLATE_FORM_FIELD],
  ...
})
export class MultiSelectComponent {
  protected readonly field = inject(FORM_FIELD, { optional: true, skipSelf: true });

  constructor() {
    connectFormField(() => this.trigger().nativeElement, { skipSelf: true });
  }
}
```

Then add the control to the forms page of the design system, inside a field and on its own.
