import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonVariant } from '../../../shared/button/button.component';
import { DateRange } from '../../../shared/calendar/iso-date';
import { CheckboxComponent } from '../../../shared/checkbox/checkbox.component';
import { DatePickerComponent } from '../../../shared/date-picker/date-picker.component';
import { DateRangePickerComponent } from '../../../shared/date-picker/date-range-picker.component';
import { FormFieldComponent } from '../../../shared/form-field/form-field.component';
import { FormGroupComponent } from '../../../shared/form-field/form-group.component';
import { InputComponent } from '../../../shared/input/input.component';
import { InputGroupComponent } from '../../../shared/input-group/input-group.component';
import {
  MultiSelectComponent,
  MultiSelectOption,
} from '../../../shared/multi-select/multi-select.component';
import { RadioComponent } from '../../../shared/radio/radio.component';
import { SelectComponent } from '../../../shared/select/select.component';
import { SwitchComponent } from '../../../shared/switch/switch.component';
import { TextareaComponent } from '../../../shared/textarea/textarea.component';
import { TimePickerComponent } from '../../../shared/time-picker/time-picker.component';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-design-system-forms',
  imports: [
    CheckboxComponent,
    DatePickerComponent,
    DateRangePickerComponent,
    DemoPanelsComponent,
    FormFieldComponent,
    FormGroupComponent,
    InputComponent,
    InputGroupComponent,
    MultiSelectComponent,
    RadioComponent,
    SelectComponent,
    SwitchComponent,
    TextareaComponent,
    TimePickerComponent,
    TranslatePipe,
  ],
  styleUrl: 'forms.component.scss',
  templateUrl: 'forms.component.html',
})
export class FormsComponent {
  protected readonly selectOptions: MultiSelectOption<ButtonVariant>[] = [
    { value: 'primary', labelKey: 'pages.designSystem.buttons.primary' },
    { value: 'secondary', labelKey: 'pages.designSystem.buttons.secondary' },
    { value: 'danger', labelKey: 'pages.designSystem.buttons.danger' },
    { value: 'success', labelKey: 'pages.designSystem.buttons.success' },
    { value: 'info', labelKey: 'pages.designSystem.buttons.info' },
    { value: 'warning', labelKey: 'pages.designSystem.buttons.warning' },
  ];
  protected readonly singleVariant = signal<ButtonVariant | null>('primary');
  protected readonly fieldVariant = signal<ButtonVariant | null>(null);
  protected readonly selectedVariants = signal<ButtonVariant[]>([]);
  protected readonly fieldVariants = signal<ButtonVariant[]>([]);
  protected readonly showErrors = signal(false);
  protected readonly fieldDate = signal<string | null>(null);
  protected readonly fieldRange = signal<DateRange>({ start: null, end: null });
  protected readonly date = signal<string | null>(null);
  protected readonly range = signal<DateRange>({ start: null, end: null });
  protected readonly time = signal<string | null>(null);
  protected readonly fieldTime = signal<string | null>(null);
  protected readonly deliveryOptions = [
    'pages.designSystem.formField.deliveryOptions.standard',
    'pages.designSystem.formField.deliveryOptions.express',
    'pages.designSystem.formField.deliveryOptions.collect',
  ];
  protected readonly radioOptions = [
    'pages.designSystem.toggles.radioOptions.one',
    'pages.designSystem.toggles.radioOptions.two',
    'pages.designSystem.toggles.radioOptions.three',
  ];

  protected radioName(scheme?: string): string {
    return `design-system-radio-${scheme ?? 'default'}`;
  }
}
