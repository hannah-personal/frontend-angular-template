import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-tooltip',
  template: '{{ text() }}',
  styleUrl: 'tooltip.component.scss',
  host: { popover: 'manual', role: 'tooltip', '[id]': 'id()' },
})
export class TooltipComponent {
  readonly text = input.required<string>();
  readonly id = input.required<string>();
}
