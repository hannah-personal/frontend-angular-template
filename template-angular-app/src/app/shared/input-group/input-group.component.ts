import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { INPUT_GROUP } from './input-group-context';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-input-group',
  imports: [IconComponent, TranslatePipe],
  templateUrl: 'input-group.component.html',
  styleUrl: 'input-group.component.scss',
  providers: [{ provide: INPUT_GROUP, useValue: true }],
  host: { '[class.in-form-field]': '!!field' },
})
export class InputGroupComponent {
  protected readonly field = inject(FORM_FIELD, { optional: true });
  protected readonly password = signal<HTMLInputElement | undefined>(undefined);
  protected readonly revealed = signal(false);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() =>
      this.password.set(
        host.querySelector<HTMLInputElement>('input[type="password"]') ?? undefined,
      ),
    );
  }

  protected toggleReveal(): void {
    const input = this.password();
    if (!input) return;
    this.revealed.update((revealed) => !revealed);
    input.type = this.revealed() ? 'text' : 'password';
  }
}
