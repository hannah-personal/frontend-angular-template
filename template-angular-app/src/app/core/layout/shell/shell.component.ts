import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter } from 'rxjs';

import { readStored, writeStored } from '../../storage/local-storage';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

const SIDEBAR_STORAGE_KEY = 'app.sidebarStyle';
const SIDEBAR_STYLES = ['collapsed', 'expanded'] as const;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-shell',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, FooterComponent, TranslatePipe],
  styleUrl: 'shell.component.scss',
  templateUrl: 'shell.component.html',
  host: { '[class.collapsed]': 'collapsed()' },
})
export class ShellComponent {
  private readonly drawer = viewChild<ElementRef<HTMLDialogElement>>('drawer');
  private readonly desktopQuery = matchBreakpoint('md');

  protected readonly isDesktop = signal(this.desktopQuery?.matches ?? true);
  protected readonly collapsed = signal(
    readStored(SIDEBAR_STORAGE_KEY, SIDEBAR_STYLES) === 'collapsed',
  );
  protected readonly drawerOpen = signal(false);
  protected readonly menuExpanded = computed(() =>
    this.isDesktop() ? !this.collapsed() : this.drawerOpen(),
  );

  constructor() {
    effect(() => writeStored(SIDEBAR_STORAGE_KEY, this.collapsed() ? 'collapsed' : undefined));

    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.closeDrawer());

    const onBreakpointChange = (event: MediaQueryListEvent) => {
      this.isDesktop.set(event.matches);
      if (event.matches) this.closeDrawer();
    };
    this.desktopQuery?.addEventListener('change', onBreakpointChange);
    inject(DestroyRef).onDestroy(() =>
      this.desktopQuery?.removeEventListener('change', onBreakpointChange),
    );
  }

  protected toggleMenu(): void {
    if (this.isDesktop()) {
      this.collapsed.update((collapsed) => !collapsed);
    } else {
      this.drawer()?.nativeElement.showModal();
      this.drawerOpen.set(true);
    }
  }

  protected closeDrawer(): void {
    this.drawer()?.nativeElement.close();
  }

  protected onDrawerClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeDrawer();
  }
}

function matchBreakpoint(name: string): MediaQueryList | undefined {
  const document = inject(DOCUMENT);
  const view = document.defaultView;
  const width = view
    ?.getComputedStyle(document.documentElement)
    .getPropertyValue(`--breakpoint-${name}`)
    .trim();
  return width ? view?.matchMedia(`(min-width: ${width})`) : undefined;
}
