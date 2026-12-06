import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonVariant } from '../../../shared/button/button.component';
import { CheckboxComponent } from '../../../shared/checkbox/checkbox.component';
import { InputComponent } from '../../../shared/input/input.component';
import {
  MultiSelectComponent,
  MultiSelectOption,
} from '../../../shared/multi-select/multi-select.component';
import { RadioComponent } from '../../../shared/radio/radio.component';
import { SelectComponent } from '../../../shared/select/select.component';
import { SwitchComponent } from '../../../shared/switch/switch.component';
import { TextareaComponent } from '../../../shared/textarea/textarea.component';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo-forms',
  imports: [
    CheckboxComponent,
    DemoPanelsComponent,
    InputComponent,
    MultiSelectComponent,
    RadioComponent,
    SelectComponent,
    SwitchComponent,
    TextareaComponent,
    TranslatePipe,
  ],
  styleUrl: 'forms.component.scss',
  templateUrl: 'forms.component.html',
})
export class FormsComponent {
  protected readonly selectOptions: MultiSelectOption<ButtonVariant>[] = [
    { value: 'primary', labelKey: 'pages.styleDemo.buttons.primary' },
    { value: 'secondary', labelKey: 'pages.styleDemo.buttons.secondary' },
    { value: 'danger', labelKey: 'pages.styleDemo.buttons.danger' },
    { value: 'success', labelKey: 'pages.styleDemo.buttons.success' },
    { value: 'info', labelKey: 'pages.styleDemo.buttons.info' },
    { value: 'warning', labelKey: 'pages.styleDemo.buttons.warning' },
  ];
  protected readonly selectedVariants = signal<ButtonVariant[]>([]);
  protected readonly radioOptions = [
    'pages.styleDemo.toggles.radioOptions.one',
    'pages.styleDemo.toggles.radioOptions.two',
    'pages.styleDemo.toggles.radioOptions.three',
  ];

  protected radioName(scheme?: string): string {
    return `style-demo-radio-${scheme ?? 'default'}`;
  }
}
