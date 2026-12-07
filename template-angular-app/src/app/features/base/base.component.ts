import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { CardComponent } from '../../shared/card/card.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-base',
  imports: [CardComponent, TranslatePipe],
  styleUrl: 'base.component.scss',
  templateUrl: 'base.component.html',
})
export class BaseComponent {
  protected lettersOf(text: string): string[] {
    return Array.from(text);
  }
}
