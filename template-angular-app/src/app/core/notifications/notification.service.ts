import { inject, Injectable, signal } from '@angular/core';

import { NOTIFICATION_CONFIG, ToastType } from './notification.config';
import { ENTITIES, Entity, Message, MESSAGE_OVERRIDES, MESSAGES } from './notification-messages';

export interface Toast {
  id: number;
  type: ToastType;
  messageKey: string;
  entityKey: string;
}

export interface ToastOptions {
  duration?: number | null;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly config = inject(NOTIFICATION_CONFIG);
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private readonly items = signal<Toast[]>([]);
  private nextId = 0;

  readonly toasts = this.items.asReadonly();

  success(message: Message, entity: Entity, options?: ToastOptions): number {
    return this.show('success', message, entity, options);
  }

  info(message: Message, entity: Entity, options?: ToastOptions): number {
    return this.show('info', message, entity, options);
  }

  warning(message: Message, entity: Entity, options?: ToastOptions): number {
    return this.show('warning', message, entity, options);
  }

  error(message: Message, entity: Entity, options?: ToastOptions): number {
    return this.show('error', message, entity, options);
  }

  dismiss(id: number): void {
    clearTimeout(this.timers.get(id));
    this.timers.delete(id);
    this.items.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }

  private show(type: ToastType, message: Message, entity: Entity, options?: ToastOptions): number {
    const messageKey = MESSAGE_OVERRIDES[entity]?.[message] ?? MESSAGES[message];
    const entityKey = ENTITIES[entity];
    const duration =
      options?.duration === undefined ? this.config.durations[type] : options.duration;

    // A repeat of a visible toast restarts its timer instead of stacking a copy.
    const existing = this.items().find(
      (toast) =>
        toast.type === type && toast.messageKey === messageKey && toast.entityKey === entityKey,
    );
    if (existing) {
      this.startTimer(existing.id, duration);
      return existing.id;
    }

    const id = this.nextId++;
    this.items.update((toasts) => [{ id, type, messageKey, entityKey }, ...toasts]);
    this.startTimer(id, duration);

    this.items()
      .slice(this.config.max)
      .forEach((toast) => this.dismiss(toast.id));

    return id;
  }

  private startTimer(id: number, duration: number | null): void {
    clearTimeout(this.timers.get(id));
    if (duration === null) {
      this.timers.delete(id);
      return;
    }
    this.timers.set(
      id,
      setTimeout(() => this.dismiss(id), duration),
    );
  }
}
