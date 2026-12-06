import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
  selector: 'app-sidebar',
  styleUrl: 'sidebar.component.scss',
  templateUrl: 'sidebar.component.html',
})
export class SideBarComponent {
  readonly collapsed = input(false);
}
