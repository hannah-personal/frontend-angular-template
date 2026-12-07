import { inject, Injectable, signal, TemplateRef, Type } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router } from '@angular/router';
import { filter } from 'rxjs';

import { DialogRef } from './dialog-ref';

export type DialogSize = 'sm' | 'md' | 'lg' | 'xl';

export interface DialogConfig {
  titleKey: string;
  size?: DialogSize;
  inputs?: Record<string, unknown>;
  dismissible?: boolean;
}

export interface OpenDialog {
  ref: DialogRef;
  content: Type<unknown> | TemplateRef<unknown>;
  config: DialogConfig;
}

@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly items = signal<OpenDialog[]>([]);
  private nextId = 0;

  readonly dialogs = this.items.asReadonly();

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.closeAll());
  }

  open<R = unknown>(
    content: Type<unknown> | TemplateRef<unknown>,
    config: DialogConfig,
  ): DialogRef<R> {
    const id = this.nextId++;
    const ref = new DialogRef<R>(id, () =>
      this.items.update((dialogs) => dialogs.filter((dialog) => dialog.ref.id !== id)),
    );
    this.items.update((dialogs) => [...dialogs, { ref, content, config }]);
    return ref;
  }

  closeAll(): void {
    [...this.items()].reverse().forEach((dialog) => dialog.ref.close());
  }
}
