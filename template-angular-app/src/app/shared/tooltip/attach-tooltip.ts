import {
  afterNextRender,
  ApplicationRef,
  ComponentRef,
  createComponent,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  Signal,
  signal,
  untracked,
} from '@angular/core';

import {
  PlacementOptions,
  placePopover,
  placePopoverAtPoint,
  trackPopover,
} from '../popover/popover';
import { TooltipComponent } from './tooltip.component';

const SHOW_DELAY = 400;
const HIDE_DELAY = 100;
const PLACEMENT: PlacementOptions = { side: 'above', align: 'center', matchWidth: false };

let nextId = 0;

export interface TooltipOptions {
  describe?: boolean;
}

export function attachTooltip(
  text: Signal<string>,
  { describe = true }: TooltipOptions = {},
): void {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const document = inject(DOCUMENT);
  const appRef = inject(ApplicationRef);
  const environmentInjector = inject(EnvironmentInjector);
  const id = `tooltip-${nextId++}`;
  const rendered = signal(false);
  const tip = signal<ComponentRef<TooltipComponent> | undefined>(undefined);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopTracking: (() => void) | undefined;

  const tipElement = () => untracked(tip)?.location.nativeElement as HTMLElement | undefined;

  const onEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') hide(true);
  };

  let pointer = { x: 0, y: 0 };
  const onPointerMove = (event: MouseEvent) => (pointer = { x: event.clientX, y: event.clientY });
  const onScroll = () => hide(true);

  const open = (atPointer: boolean) => {
    const element = tipElement();
    if (!element || !untracked(text) || element.matches(':popover-open')) return;
    element.showPopover();
    if (atPointer) {
      placePopoverAtPoint(pointer.x, pointer.y, element);
      window.addEventListener('scroll', onScroll, true);
      stopTracking = () => window.removeEventListener('scroll', onScroll, true);
    } else {
      placePopover(host, element, PLACEMENT);
      stopTracking = trackPopover(host, element, PLACEMENT);
    }
    document.addEventListener('keydown', onEscape);
  };

  const close = () => {
    const element = tipElement();
    if (element?.matches(':popover-open')) element.hidePopover();
    stopTracking?.();
    stopTracking = undefined;
    document.removeEventListener('keydown', onEscape);
  };

  const show = (delayed: boolean) => {
    clearTimeout(timer);
    if (delayed) {
      timer = setTimeout(() => open(true), SHOW_DELAY);
    } else {
      open(false);
    }
  };

  function hide(immediately = false): void {
    clearTimeout(timer);
    if (immediately) {
      close();
    } else {
      timer = setTimeout(close, HIDE_DELAY);
    }
  }

  const listeners: [string, (event: Event) => void][] = [
    [
      'mouseenter',
      (event) => {
        onPointerMove(event as MouseEvent);
        show(true);
      },
    ],
    ['mousemove', (event) => onPointerMove(event as MouseEvent)],
    ['mouseleave', () => hide()],
    ['focusin', () => host.matches(':focus-visible') && show(false)],
    ['focusout', () => hide(true)],
    ['pointerdown', () => hide(true)],
  ];
  for (const [type, listener] of listeners) host.addEventListener(type, listener);

  const createTip = () => {
    const ref = createComponent(TooltipComponent, { environmentInjector });
    ref.setInput('id', id);
    appRef.attachView(ref.hostView);
    document.body.appendChild(ref.location.nativeElement);
    const element = ref.location.nativeElement as HTMLElement;
    element.addEventListener('mouseenter', () => clearTimeout(timer));
    element.addEventListener('mouseleave', () => hide());
    return ref;
  };

  afterNextRender(() => rendered.set(true));

  effect(() => {
    if (rendered() && text() && !untracked(tip)) tip.set(createTip());
  });

  effect(() => {
    const current = tip();
    current?.setInput('text', text());
    if (!text()) close();
    if (describe && current && text()) {
      host.setAttribute('aria-describedby', id);
    } else {
      host.removeAttribute('aria-describedby');
    }
  });

  inject(DestroyRef).onDestroy(() => {
    for (const [type, listener] of listeners) host.removeEventListener(type, listener);
    hide(true);
    untracked(tip)?.destroy();
  });
}
