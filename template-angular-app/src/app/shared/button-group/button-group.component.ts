import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
  ViewEncapsulation,
} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-button-group',
  template: '<ng-content />',
  styleUrl: 'button-group.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '[class.joined]': 'joined()',
  },
})
export class ButtonGroupComponent {
  readonly label = input<string>();
  readonly joined = input(false, { transform: booleanAttribute });
}
