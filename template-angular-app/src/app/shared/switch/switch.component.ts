import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';

import { connectFormField, FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-switch',
  imports: [IconComponent],
  styleUrl: 'switch.component.scss',
  templateUrl: 'switch.component.html',
  host: { '[class.checked]': 'checked()' },
})
export class SwitchComponent {
  readonly checked = model(false);
  readonly label = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly iconOn = input<IconName>();
  readonly iconOff = input<IconName>();

  protected readonly field = inject(FORM_FIELD, { optional: true });
  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');

  constructor() {
    connectFormField(() => this.button().nativeElement);
  }

  protected toggle(): void {
    this.checked.update((checked) => !checked);
  }
}
