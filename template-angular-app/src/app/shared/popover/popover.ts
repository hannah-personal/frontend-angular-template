const OFFSET = 4;

export interface PlacementOptions {
  side?: 'below' | 'above' | 'start' | 'end';
  align?: 'start' | 'center' | 'end';
  matchWidth?: boolean;
}

export function placePopover(
  trigger: HTMLElement,
  panel: HTMLElement,
  { side = 'below', align = 'start', matchWidth = true }: PlacementOptions = {},
): void {
  const rect = trigger.getBoundingClientRect();
  if (matchWidth) panel.style.minWidth = `${rect.width}px`;
  panel.style.right = '';

  if (side === 'start' || side === 'end') {
    const flyoutTop = Math.min(rect.top, window.innerHeight - panel.offsetHeight - OFFSET);
    panel.style.top = `${Math.max(OFFSET, flyoutTop)}px`;
    if (side === 'start') {
      panel.style.left = 'auto';
      panel.style.right = `${document.documentElement.clientWidth - rect.left + OFFSET}px`;
      return;
    }
    const roomOnRight = rect.right + OFFSET + panel.offsetWidth <= window.innerWidth - OFFSET;
    const flyoutLeft = roomOnRight ? rect.right + OFFSET : rect.left - OFFSET - panel.offsetWidth;
    panel.style.left = `${Math.max(OFFSET, flyoutLeft)}px`;
    return;
  }

  const height = panel.offsetHeight + OFFSET;
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  const below =
    side === 'below'
      ? spaceBelow >= height || spaceBelow >= spaceAbove
      : spaceAbove < height && spaceBelow > spaceAbove;
  const top = below ? rect.bottom + OFFSET : rect.top - height;

  const preferredLeft =
    align === 'center'
      ? rect.left + (rect.width - panel.offsetWidth) / 2
      : align === 'end'
        ? rect.right - panel.offsetWidth
        : rect.left;
  const left = Math.max(
    OFFSET,
    Math.min(preferredLeft, window.innerWidth - panel.offsetWidth - OFFSET),
  );
  panel.style.top = `${top}px`;
  panel.style.left = `${left}px`;
}

const CURSOR_HEIGHT = 20;

export function placePopoverAtPoint(x: number, y: number, panel: HTMLElement): void {
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  const right = x + OFFSET + width <= window.innerWidth - OFFSET;
  const below = y + CURSOR_HEIGHT + height <= window.innerHeight - OFFSET;
  const left = right ? x + OFFSET : x - OFFSET - width;
  const top = below ? y + CURSOR_HEIGHT : y - OFFSET - height;
  panel.style.left = `${Math.max(OFFSET, Math.min(left, window.innerWidth - width - OFFSET))}px`;
  panel.style.top = `${Math.max(OFFSET, Math.min(top, window.innerHeight - height - OFFSET))}px`;
}

export function trackPopover(
  trigger: HTMLElement,
  panel: HTMLElement,
  options?: PlacementOptions,
): () => void {
  const place = () => placePopover(trigger, panel, options);
  window.addEventListener('scroll', place, true);
  window.addEventListener('resize', place);
  return () => {
    window.removeEventListener('scroll', place, true);
    window.removeEventListener('resize', place);
  };
}

export function moveFocus(event: KeyboardEvent, items: HTMLElement[], wrap = false): boolean {
  const last = items.length - 1;
  const current = items.indexOf(document.activeElement as HTMLElement);
  const next = (step: number) =>
    wrap
      ? (current + step + items.length) % items.length
      : Math.min(Math.max(current + step, 0), last);
  const target = { ArrowDown: next(1), ArrowUp: next(-1), Home: 0, End: last }[event.key];
  if (target === undefined) return false;
  event.preventDefault();
  items[target]?.focus();
  return true;
}
