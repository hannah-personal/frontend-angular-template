import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'select[appSelect]',
  template: '<ng-content />',
  styleUrl: 'select.component.scss',
})
export class SelectComponent {}
