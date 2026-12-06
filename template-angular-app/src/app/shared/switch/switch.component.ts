import { booleanAttribute, ChangeDetectionStrategy, Component, input, model } from '@angular/core';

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
  readonly label = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly iconOn = input<IconName>();
  readonly iconOff = input<IconName>();

  protected toggle(): void {
    this.checked.update((checked) => !checked);
  }
}
