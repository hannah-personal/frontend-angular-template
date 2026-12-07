import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonComponent } from '../../shared/button/button.component';
import { DialogActionsComponent } from '../../shared/dialog/dialog-actions.component';
import { DialogRef } from '../../shared/dialog/dialog-ref';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-confirm-dialog',
  imports: [ButtonComponent, DialogActionsComponent, TranslatePipe],
  template: `
    <p class="message">{{ 'layout.confirm.message' | translate }}</p>
    <app-dialog-actions>
      <!-- eslint-disable-next-line @angular-eslint/template/no-autofocus -->
      <button appButton variant="secondary" type="button" autofocus (click)="ref.close(false)">
        {{ 'layout.confirm.cancel' | translate }}
      </button>
      <button appButton variant="danger" type="button" (click)="ref.close(true)">
        {{ 'layout.confirm.confirm' | translate }}
      </button>
    </app-dialog-actions>
  `,
  styles: `
    .message {
      margin: 0;
    }
  `,
})
export class ConfirmDialogComponent {
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
}
