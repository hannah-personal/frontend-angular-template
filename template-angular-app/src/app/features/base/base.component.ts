import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ButtonComponent } from '../../shared/button/button.component';
import { ButtonGroupComponent } from '../../shared/button-group/button-group.component';
import { CardComponent } from '../../shared/card/card.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-base',
  imports: [RouterLink, ButtonComponent, CardComponent, ButtonGroupComponent],
  styleUrl: 'base.component.scss',
  templateUrl: 'base.component.html',
})
export class BaseComponent {}
