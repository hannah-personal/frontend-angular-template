import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { NotificationService } from '../../../core/notifications/notification.service';
import { BannerComponent } from '../../../shared/banner/banner.component';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-design-system-feedback',
  imports: [
    BannerComponent,
    ButtonComponent,
    ButtonGroupComponent,
    DemoPanelsComponent,
    SpinnerComponent,
    TranslatePipe,
  ],
  styleUrl: 'feedback.component.scss',
  templateUrl: 'feedback.component.html',
})
export class FeedbackComponent {
  protected readonly notifications = inject(NotificationService);
  protected readonly saving = signal(false);
  protected readonly showDismissible = signal(true);

  protected simulateSave(): void {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }
}
