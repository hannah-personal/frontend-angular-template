import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'input[appInput]',
  template: '',
  styleUrl: 'input.component.scss',
})
export class InputComponent {}
