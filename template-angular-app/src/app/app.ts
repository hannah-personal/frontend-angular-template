import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ToastContainerComponent } from './core/notifications/toast-container.component';
import { DialogHostComponent } from './shared/dialog/dialog-host.component';

@Component({
  imports: [RouterOutlet, DialogHostComponent, ToastContainerComponent],
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <router-outlet />
    <app-dialog-host />
    <app-toast-container />
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
    }
  `,
})
export class App {}
