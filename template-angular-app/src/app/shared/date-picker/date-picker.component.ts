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
import { CalendarComponent } from '../calendar/calendar.component';
import { fromIsoDate, IsoDate } from '../calendar/iso-date';
import { connectFormField, FORM_FIELD, ISOLATE_FORM_FIELD } from '../form-field/form-field-context';
import { IconComponent } from '../icon/icon.component';
import { placePopover, trackPopover } from '../popover/popover';

let nextId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-date-picker',
  imports: [CalendarComponent, IconComponent, TranslatePipe],
  templateUrl: 'date-picker.component.html',
  styleUrl: 'date-picker.component.scss',
  viewProviders: [ISOLATE_FORM_FIELD],
  host: { '[class.in-form-field]': '!!field' },
})
export class DatePickerComponent {
  readonly value = model<IsoDate | null>(null);
  readonly label = input<string>();
  readonly placeholder = input<string>();
  readonly min = input<IsoDate>();
  readonly max = input<IsoDate>();
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly calendar = viewChild.required(CalendarComponent);
  private readonly locale = inject(LanguageService).language;

  protected readonly id = `date-picker-${nextId++}`;
  protected readonly field = inject(FORM_FIELD, { optional: true, skipSelf: true });
  protected readonly labelledBy = computed(
    () => `${this.field?.labelId ?? `${this.id}-label`} ${this.id}-summary`,
  );
  protected readonly summary = computed(() => {
    const value = this.value();
    return value
      ? new Intl.DateTimeFormat(this.locale(), { dateStyle: 'medium' }).format(fromIsoDate(value))
      : null;
  });
  private stopTracking?: () => void;

  constructor() {
    connectFormField(() => this.trigger().nativeElement, { skipSelf: true });
    inject(DestroyRef).onDestroy(() => this.stopTracking?.());
  }

  protected select(day: IsoDate): void {
    this.value.set(day);
    this.panel().nativeElement.hidePopover();
    this.trigger().nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;
    event.preventDefault();
    this.value.set(null);
    this.panel().nativeElement.hidePopover();
    this.trigger().nativeElement.focus();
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
    this.calendar().focusOn(this.value());
  }

  private place(): void {
    placePopover(this.trigger().nativeElement, this.panel().nativeElement, { matchWidth: false });
  }
}
