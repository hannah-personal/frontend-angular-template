import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'textarea[appTextarea]',
  template: '',
  styleUrl: 'textarea.component.scss',
})
export class TextareaComponent {}
