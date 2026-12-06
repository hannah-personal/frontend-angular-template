import { inject, Injectable } from '@angular/core';

import { DialogService } from '../../shared/dialog/dialog.service';
import { ConfirmDialogComponent } from './confirm-dialog.component';

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private readonly dialogs = inject(DialogService);

  async ask(): Promise<boolean> {
    const ref = this.dialogs.open<boolean>(ConfirmDialogComponent, {
      titleKey: 'layout.confirm.title',
      size: 'sm',
    });
    return (await ref.closed) === true;
  }
}
