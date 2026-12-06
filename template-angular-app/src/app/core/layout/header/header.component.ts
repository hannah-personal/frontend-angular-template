import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';

import { ButtonComponent } from '../../../shared/button/button.component';
import { IconComponent } from '../../../shared/icon/icon.component';
import { SwitchComponent } from '../../../shared/switch/switch.component';
import { ThemeService } from '../../themes/theme.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header',
  imports: [ButtonComponent, IconComponent, SwitchComponent],
  styleUrl: 'header.component.scss',
  templateUrl: 'header.component.html',
})
export class HeaderComponent {
  readonly menuExpanded = input(false);
  readonly menuToggle = output<void>();

  protected readonly theme = inject(ThemeService);
}
