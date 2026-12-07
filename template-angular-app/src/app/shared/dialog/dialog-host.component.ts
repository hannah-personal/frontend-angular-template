import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { DialogService } from './dialog.service';
import { DialogFrameComponent } from './dialog-frame.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-dialog-host',
  imports: [DialogFrameComponent],
  template: `
    @for (dialog of dialogs.dialogs(); track dialog.ref.id) {
      <app-dialog-frame [dialog]="dialog" />
    }
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class DialogHostComponent {
  protected readonly dialogs = inject(DialogService);
}
