import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';

import { connectFormField } from '../form-field/form-field-context';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'input[type=radio][appRadio]',
  template: '',
  styleUrl: 'radio.component.scss',
})
export class RadioComponent {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    connectFormField(() => host);
  }
}
