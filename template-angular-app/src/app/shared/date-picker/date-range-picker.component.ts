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
  signal,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { CalendarComponent } from '../calendar/calendar.component';
import { DateRange, fromIsoDate, IsoDate } from '../calendar/iso-date';
import { connectFormField, FORM_FIELD, ISOLATE_FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { placePopover, trackPopover } from '../popover/popover';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-date-range-picker',
  imports: [CalendarComponent, IconComponent, TranslatePipe],
  templateUrl: 'date-range-picker.component.html',
  styleUrl: 'date-picker.component.scss',
  viewProviders: [ISOLATE_FORM_FIELD],
  host: { '[class.in-form-field]': '!!field' },
})
export class DateRangePickerComponent {
  readonly value = model<DateRange>({ start: null, end: null });
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly min = input<IsoDate>();
  readonly max = input<IsoDate>();
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly calendar = viewChild.required(CalendarComponent);
  private readonly locale = inject(LanguageService).language;

  protected readonly pending = signal<IsoDate | null>(null);
  protected readonly id = `date-range-picker-${nextId++}`;
  protected readonly field = inject(FORM_FIELD, { optional: true, skipSelf: true });
  protected readonly labelledBy = computed(
    () => `${this.field?.labelId ?? `${this.id}-label`} ${this.id}-summary`,
  );
  protected readonly summary = computed(() => {
    const { start, end } = this.value();
    if (!start || !end) return null;
    return new Intl.DateTimeFormat(this.locale(), { dateStyle: 'medium' }).formatRange(
      fromIsoDate(start),
      fromIsoDate(end),
    );
  });
  private stopTracking?: () => void;

  constructor() {
    connectFormField(() => this.trigger().nativeElement, { skipSelf: true });
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
  }

  protected select(day: IsoDate): void {
    const start = this.pending();
    if (!start) {
      this.pending.set(day);
      return;
    }
    this.value.set(day < start ? { start: day, end: start } : { start, end: day });
    this.pending.set(null);
    this.panel().nativeElement.hidePopover();
    this.trigger().nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;
    event.preventDefault();
    this.value.set({ start: null, end: null });
    this.pending.set(null);
    this.panel().nativeElement.hidePopover();
    this.trigger().nativeElement.focus();
  }

  protected onBeforeToggle(event: Event): void {
    if ((event as ToggleEvent).newState === 'open') this.place();
  }

  protected onToggle(event: Event): void {
    if ((event as ToggleEvent).newState !== 'open') {
      // Closing half-way through picking keeps the previous range.
      this.pending.set(null);
      this.stopTracking?.();
      return;
    }
    this.place();
    this.stopTracking = trackPopover(this.trigger().nativeElement, this.panel().nativeElement, {
      matchWidth: false,
    });
    this.calendar().focusOn(this.value().start);
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement, { matchWidth: false });
  }
}
