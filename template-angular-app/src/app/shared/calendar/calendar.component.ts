import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { ButtonComponent } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';
import {
  addDays,
  addMonths,
  firstDayOfWeek,
  fromIsoDate,
  IsoDate,
  monthWeeks,
  sameMonth,
  today,
} from './iso-date';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-calendar',
  imports: [ButtonComponent, IconComponent, TranslatePipe],
  templateUrl: 'calendar.component.html',
  styleUrl: 'calendar.component.scss',
})
export class CalendarComponent {
  readonly start = input<IsoDate | null>(null);
  readonly end = input<IsoDate | null>(null);
  readonly range = input(false, { transform: booleanAttribute });
  readonly min = input<IsoDate>();
  readonly max = input<IsoDate>();
  readonly pick = output<IsoDate>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly locale = inject(LanguageService).language;

  protected readonly active = signal<IsoDate>(today());
  protected readonly hovered = signal<IsoDate | null>(null);
  protected readonly todayIso = today();

  private readonly weekStart = computed(() => firstDayOfWeek(this.locale()));
  protected readonly weeks = computed(() => monthWeeks(this.active(), this.weekStart()));
  protected readonly monthLabel = computed(() =>
    new Intl.DateTimeFormat(this.locale(), { month: 'long', year: 'numeric' }).format(
      fromIsoDate(this.active()),
    ),
  );
  protected readonly weekdays = computed(() => {
    const short = new Intl.DateTimeFormat(this.locale(), { weekday: 'short' });
    const long = new Intl.DateTimeFormat(this.locale(), { weekday: 'long' });
    return this.weeks()[0].map((day) => ({
      short: short.format(fromIsoDate(day)),
      long: long.format(fromIsoDate(day)),
    }));
  });
  private readonly fullDate = computed(
    () => new Intl.DateTimeFormat(this.locale(), { dateStyle: 'full' }),
  );
  private readonly shaded = computed(() => {
    const start = this.start();
    if (!this.range() || !start) return null;
    const end = this.end() ?? this.hovered();
    if (!end) return null;
    return start <= end ? { from: start, to: end } : { from: end, to: start };
  });

  focusOn(date?: IsoDate | null): void {
    this.active.set(date ?? this.start() ?? today());
    this.focusActive();
  }

  protected moveMonth(months: number): void {
    this.active.update((day) => addMonths(day, months));
  }

  protected choose(day: IsoDate): void {
    this.active.set(day);
    this.pick.emit(day);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const day = this.active();
    const weekday = (fromIsoDate(day).getDay() - this.weekStart() + 7) % 7;
    const target = {
      ArrowLeft: addDays(day, -1),
      ArrowRight: addDays(day, 1),
      ArrowUp: addDays(day, -7),
      ArrowDown: addDays(day, 7),
      Home: addDays(day, -weekday),
      End: addDays(day, 6 - weekday),
      PageUp: addMonths(day, -1),
      PageDown: addMonths(day, 1),
    }[event.key];
    if (!target) return;
    event.preventDefault();
    this.active.set(target);
    this.focusActive();
  }

  protected inMonth(day: IsoDate): boolean {
    return sameMonth(day, this.active());
  }

  protected isSelected(day: IsoDate): boolean {
    return day === this.start() || day === this.end();
  }

  protected isInRange(day: IsoDate): boolean {
    const shaded = this.shaded();
    return !!shaded && day > shaded.from && day < shaded.to;
  }

  protected isRangeEdge(day: IsoDate, edge: 'from' | 'to'): boolean {
    const shaded = this.shaded();
    return !!shaded && shaded.from !== shaded.to && day === shaded[edge];
  }

  protected isDisabled(day: IsoDate): boolean {
    const min = this.min();
    const max = this.max();
    return (!!min && day < min) || (!!max && day > max);
  }

  protected dayNumber(day: IsoDate): number {
    return Number(day.slice(8));
  }

  protected dayLabel(day: IsoDate): string {
    return this.fullDate().format(fromIsoDate(day));
  }

  private focusActive(): void {
    afterNextRender(
      () => this.host.querySelector<HTMLButtonElement>(`[data-date="${this.active()}"]`)?.focus(),
      { injector: this.injector },
    );
  }
}
