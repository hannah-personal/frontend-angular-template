import { Directive, input } from '@angular/core';

import { attachTooltip } from './attach-tooltip';

@Directive({ selector: '[appTooltip]' })
export class TooltipDirective {
  readonly text = input.required<string>({ alias: 'appTooltip' });

  constructor() {
    attachTooltip(this.text);
  }
}
