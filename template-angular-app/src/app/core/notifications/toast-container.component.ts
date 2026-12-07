import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonComponent } from '../../shared/button/button.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { IconName } from '../../shared/icon/icons';
import { ToastType } from './notification.config';
import { NotificationService } from './notification.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-toast-container',
  imports: [ButtonComponent, IconComponent, TranslatePipe],
  styleUrl: 'toast-container.component.scss',
  templateUrl: 'toast-container.component.html',
  host: { popover: 'manual', 'aria-live': 'polite' },
})
export class ToastContainerComponent {
  protected readonly notifications = inject(NotificationService);
  protected readonly icons: Record<ToastType, IconName> = {
    success: 'circle-check',
    info: 'info',
    warning: 'triangle-alert',
    error: 'circle-x',
  };

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => host.showPopover());
  }
}
