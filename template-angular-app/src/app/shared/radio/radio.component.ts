import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'input[type=radio][appRadio]',
  template: '',
  styleUrl: 'radio.component.scss',
})
export class RadioComponent {}
