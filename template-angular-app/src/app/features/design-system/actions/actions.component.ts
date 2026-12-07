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
  selector: 'app-design-system-actions',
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
    'pages.designSystem.toggles.radioOptions.one',
    'pages.designSystem.toggles.radioOptions.two',
    'pages.designSystem.toggles.radioOptions.three',
  ];
  protected readonly iconTooltips: { icon: IconName; labelKey: string }[] = [
    { icon: 'info', labelKey: 'pages.designSystem.tooltips.info' },
    { icon: 'sun', labelKey: 'pages.designSystem.tooltips.light' },
    { icon: 'moon', labelKey: 'pages.designSystem.tooltips.dark' },
  ];
  protected readonly selectedOption = signal(this.groupOptions[0]);
  protected readonly staticName = 'Ada Lovelace';
  protected readonly clickableName = 'Grace Hopper';
}
