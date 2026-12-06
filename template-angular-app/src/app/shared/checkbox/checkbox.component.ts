import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'input[type=checkbox][appCheckbox]',
  template: '',
  styleUrl: 'checkbox.component.scss',
})
export class CheckboxComponent {}
