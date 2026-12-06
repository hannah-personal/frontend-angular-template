import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { ChipComponent } from '../../../shared/chip/chip.component';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo-actions',
  imports: [
    ButtonComponent,
    ButtonGroupComponent,
    ChipComponent,
    DemoPanelsComponent,
    TranslatePipe,
  ],
  styleUrl: 'actions.component.scss',
  templateUrl: 'actions.component.html',
})
export class ActionsComponent {
  protected readonly groupOptions = [
    'pages.styleDemo.toggles.radioOptions.one',
    'pages.styleDemo.toggles.radioOptions.two',
    'pages.styleDemo.toggles.radioOptions.three',
  ];
  protected readonly selectedOption = signal(this.groupOptions[0]);
}
