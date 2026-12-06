import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ConfirmService } from '../../../core/confirm/confirm.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import { BannerComponent } from '../../../shared/banner/banner.component';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { DialogService, DialogSize } from '../../../shared/dialog/dialog.service';
import { DialogActionsComponent } from '../../../shared/dialog/dialog-actions.component';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-style-demo-feedback',
  imports: [
    BannerComponent,
    ButtonComponent,
    ButtonGroupComponent,
    DemoPanelsComponent,
    DialogActionsComponent,
    SpinnerComponent,
    TranslatePipe,
  ],
  styleUrl: 'feedback.component.scss',
  templateUrl: 'feedback.component.html',
})
export class FeedbackComponent {
  protected readonly notifications = inject(NotificationService);
  private readonly dialogs = inject(DialogService);
  private readonly confirm = inject(ConfirmService);
  private readonly sampleDialog = viewChild.required<TemplateRef<unknown>>('sampleDialog');

  protected readonly dialogSizes: DialogSize[] = ['sm', 'md', 'lg', 'xl'];
  protected readonly dialogSizeLabels: Record<DialogSize, string> = {
    sm: 'pages.styleDemo.dialogs.sizes.sm',
    md: 'pages.styleDemo.dialogs.sizes.md',
    lg: 'pages.styleDemo.dialogs.sizes.lg',
    xl: 'pages.styleDemo.dialogs.sizes.xl',
  };
  protected readonly saving = signal(false);
  protected readonly showDismissible = signal(true);

  protected openDialog(size: DialogSize): void {
    this.dialogs.open(this.sampleDialog(), { titleKey: 'pages.styleDemo.dialogs.title', size });
  }

  protected async confirmDelete(): Promise<void> {
    if (await this.confirm.ask()) this.notifications.success('deleted', 'item');
  }

  protected simulateSave(): void {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }
}
