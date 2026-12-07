import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { connectFormField, FORM_FIELD, ISOLATE_FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { moveFocus, placePopover, trackPopover } from '../popover/popover';
import { formatTime, IsoTime, nowRounded, parseIsoTime, toIsoTime } from './iso-time';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-time-picker',
  imports: [IconComponent, TranslatePipe],
  templateUrl: 'time-picker.component.html',
  styleUrl: 'time-picker.component.scss',
  viewProviders: [ISOLATE_FORM_FIELD],
  host: { '[class.in-form-field]': '!!field' },
})
export class TimePickerComponent {
  readonly value = model<IsoTime | null>(null);
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly minuteStep = input(5);
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly locale = inject(LanguageService).language;

  protected readonly id = `time-picker-${nextId++}`;
  protected readonly field = inject(FORM_FIELD, { optional: true, skipSelf: true });
  protected readonly labelledBy = computed(
    () => `${this.field?.labelId ?? `${this.id}-label`} ${this.id}-summary`,
  );
  protected readonly hours = [...Array(24).keys()];
  protected readonly minutes = computed(() =>
    [...Array(Math.ceil(60 / this.minuteStep())).keys()].map((i) => i * this.minuteStep()),
  );
  private readonly parts = computed(() =>
    parseIsoTime(this.value() ?? nowRounded(this.minuteStep())),
  );
  protected readonly summary = computed(() => {
    const value = this.value();
    return value ? formatTime(value, this.locale()) : null;
  });
  private stopTracking?: () => void;

  constructor() {
    connectFormField(() => this.trigger().nativeElement, { skipSelf: true });
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
  }

  protected pad(value: number): string {
    return String(value).padStart(2, '0');
  }

  protected isHour(hour: number): boolean {
    return this.parts().hours === hour;
  }

  protected isMinute(minute: number): boolean {
    return this.parts().minutes === minute;
  }

  protected setHour(hour: number): void {
    this.value.set(toIsoTime(hour, this.parts().minutes));
  }

  protected setMinute(minute: number): void {
    this.value.set(toIsoTime(this.parts().hours, minute));
  }

  protected onBeforeToggle(event: Event): void {
    if ((event as ToggleEvent).newState === 'open') this.place();
  }

  protected onToggle(event: Event): void {
    if ((event as ToggleEvent).newState !== 'open') {
      this.stopTracking?.();
      return;
    }
    this.place();
    this.stopTracking = trackPopover(this.trigger().nativeElement, this.panel().nativeElement, {
      matchWidth: false,
    });
    for (const column of this.columns()) {
      this.current(column)?.scrollIntoView({ block: 'center' });
    }
    this.current(this.columns()[0])?.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      this.value.set(null);
      this.close();
      return;
    }
    if (!this.panel().nativeElement.matches(':popover-open')) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      this.close();
      return;
    }
    const columns = this.columns();
    const column = columns.findIndex((c) => c.contains(document.activeElement));
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = columns[column + (event.key === 'ArrowLeft' ? -1 : 1)];
      if (next) this.current(next)?.focus();
      return;
    }
    if (column >= 0 && moveFocus(event, this.options(columns[column]))) {
      (document.activeElement as HTMLButtonElement).click();
    }
  }

  private close(): void {
    this.panel().nativeElement.hidePopover();
    this.trigger().nativeElement.focus();
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement, { matchWidth: false });
  }

  private columns(): HTMLElement[] {
    return Array.from(this.panel().nativeElement.querySelectorAll('.column'));
  }

  private options(column: HTMLElement): HTMLButtonElement[] {
    return Array.from(column.querySelectorAll('button'));
  }

  private current(column: HTMLElement): HTMLButtonElement | undefined {
    return column.querySelector<HTMLButtonElement>('.current') ?? this.options(column)[0];
  }
}
