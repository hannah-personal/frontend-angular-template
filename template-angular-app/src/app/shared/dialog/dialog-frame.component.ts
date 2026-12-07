import { NgComponentOutlet, NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  Injector,
  input,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ButtonComponent } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';
import { OpenDialog } from './dialog.service';
import { DialogRef } from './dialog-ref';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-dialog-frame',
  imports: [NgComponentOutlet, NgTemplateOutlet, ButtonComponent, IconComponent, TranslatePipe],
  styleUrl: 'dialog-frame.component.scss',
  templateUrl: 'dialog-frame.component.html',
})
export class DialogFrameComponent {
  readonly dialog = input.required<OpenDialog>();

  private readonly element = viewChild.required<ElementRef<HTMLDialogElement>>('element');
  private readonly parentInjector = inject(Injector);
  private readonly previousFocus = inject(DOCUMENT).activeElement as HTMLElement | null;

  protected readonly injector = computed(() =>
    Injector.create({
      providers: [{ provide: DialogRef, useValue: this.dialog().ref }],
      parent: this.parentInjector,
    }),
  );
  protected readonly template = computed(() => {
    const content = this.dialog().content;
    return content instanceof TemplateRef ? content : null;
  });
  protected readonly component = computed(() => {
    const content = this.dialog().content;
    return content instanceof TemplateRef ? null : content;
  });
  protected readonly dismissible = computed(() => this.dialog().config.dismissible ?? true);
  protected readonly titleId = computed(() => `dialog-title-${this.dialog().ref.id}`);

  constructor() {
    afterNextRender(() => this.element().nativeElement.showModal());
    inject(DestroyRef).onDestroy(() => this.previousFocus?.focus());
  }

  protected close(): void {
    if (this.dismissible()) this.dialog().ref.close();
  }

  protected onCancel(event: Event): void {
    event.preventDefault();
    this.close();
  }

  protected onClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }
}
