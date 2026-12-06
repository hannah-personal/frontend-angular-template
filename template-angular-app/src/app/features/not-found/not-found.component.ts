import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonComponent } from '../../shared/button/button.component';
import { CardComponent } from '../../shared/card/card.component';
import { NotFoundIllustrationComponent } from './illustration/not-found-illustration.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-not-found',
  imports: [
    RouterLink,
    ButtonComponent,
    NotFoundIllustrationComponent,
    CardComponent,
    TranslatePipe,
  ],
  styleUrl: 'not-found.component.scss',
  templateUrl: 'not-found.component.html',
})
export class NotFoundComponent {}
