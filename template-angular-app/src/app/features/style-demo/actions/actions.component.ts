import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { AvatarComponent } from '../../../shared/avatar/avatar.component';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { ChipComponent } from '../../../shared/chip/chip.component';
import { IconComponent } from '../../../shared/icon/icon.component';
import { IconName } from '../../../shared/icon/icons';
import { TooltipDirective } from '../../../shared/tooltip/tooltip.directive';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo-actions',
  imports: [
    AvatarComponent,
    ButtonComponent,
    ButtonGroupComponent,
    ChipComponent,
    IconComponent,
    TooltipDirective,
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
  protected readonly iconTooltips: { icon: IconName; labelKey: string }[] = [
    { icon: 'info', labelKey: 'pages.styleDemo.tooltips.info' },
    { icon: 'sun', labelKey: 'pages.styleDemo.tooltips.light' },
    { icon: 'moon', labelKey: 'pages.styleDemo.tooltips.dark' },
  ];
  protected readonly selectedOption = signal(this.groupOptions[0]);
  protected readonly staticName = 'Ada Lovelace';
  protected readonly clickableName = 'Grace Hopper';
}
