import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';

import { connectFormField } from '../form-field/form-field-context';
import { INPUT_GROUP } from '../input-group/input-group-context';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'input[appInput]',
  template: '',
  styleUrl: 'input.component.scss',
  host: { '[class.in-input-group]': 'inGroup' },
})
export class InputComponent {
  protected readonly inGroup = !!inject(INPUT_GROUP, { optional: true });

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    connectFormField(() => host);
  }
}
