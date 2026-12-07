import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

// Sized by `font-size` and coloured by `color` attributes
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-spinner',
  imports: [TranslatePipe],
  template: `
    @if (!decorative()) {
      <span class="label">{{ 'layout.loading' | translate }}</span>
    }
  `,
  styleUrl: 'spinner.component.scss',
  host: {
    '[attr.role]': 'decorative() ? null : "status"',
    '[attr.aria-hidden]': 'decorative() || null',
  },
})
export class SpinnerComponent {
  readonly decorative = input(false, { transform: booleanAttribute });
}
