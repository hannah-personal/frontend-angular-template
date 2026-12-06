import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { IconComponent } from '../icon/icon.component';

export interface Breadcrumb {
  labelKey: string;
  link?: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-breadcrumbs',
  imports: [IconComponent, RouterLink, TranslatePipe],
  templateUrl: 'breadcrumbs.component.html',
  styleUrl: 'breadcrumbs.component.scss',
})
export class BreadcrumbsComponent {
  readonly items = input.required<Breadcrumb[]>();
}
