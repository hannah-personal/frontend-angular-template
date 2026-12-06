import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ButtonComponent } from '../../shared/button/button.component';
import { CardComponent } from '../../shared/card/card.component';
import { NotFoundIllustrationComponent } from './illustration/not-found-illustration.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-not-found',
  imports: [RouterLink, ButtonComponent, NotFoundIllustrationComponent, CardComponent],
  styleUrl: 'not-found.component.scss',
  templateUrl: 'not-found.component.html',
})
export class NotFoundComponent {
  protected readonly generic404TitleMessage =
    "Sorry we couldn't find this page. Return back to base?";
}
