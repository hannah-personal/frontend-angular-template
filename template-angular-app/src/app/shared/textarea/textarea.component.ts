import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';

import { connectFormField } from '../form-field/form-field-context';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'textarea[appTextarea]',
  template: '',
  styleUrl: 'textarea.component.scss',
})
export class TextareaComponent {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    connectFormField(() => host);
  }
}
