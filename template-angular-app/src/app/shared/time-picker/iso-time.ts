export type IsoTime = string;

export function toIsoTime(hours: number, minutes: number): IsoTime {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function parseIsoTime(time: IsoTime): { hours: number; minutes: number } {
  const [hours, minutes] = time.split(':').map(Number);
  return { hours, minutes };
}

export function formatTime(time: IsoTime, locale: string): string {
  const { hours, minutes } = parseIsoTime(time);
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(2000, 0, 1, hours, minutes));
}

export function nowRounded(step: number): IsoTime {
  const date = new Date();
  const total = Math.round((date.getHours() * 60 + date.getMinutes()) / step) * step;
  return toIsoTime(Math.floor(total / 60) % 24, total % 60);
}
