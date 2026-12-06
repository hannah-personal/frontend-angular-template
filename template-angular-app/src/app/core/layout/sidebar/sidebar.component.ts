import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-sidebar',
  styleUrl: 'sidebar.component.scss',
  templateUrl: 'sidebar.component.html',
})
export class SideBarComponent {
  readonly collapsed = input(false);
}
