import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, map } from 'rxjs';

import { IconComponent } from '../../../shared/icon/icon.component';
import { MenuComponent } from '../../../shared/menu/menu.component';
import { MenuItemComponent } from '../../../shared/menu/menu-item.component';
import { TooltipDirective } from '../../../shared/tooltip/tooltip.directive';
import { APP_NAME } from '../../title/app-name.token';
import { LogoComponent } from '../logo/logo.component';
import { NAVIGATION, NavItem } from '../navigation';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IconComponent,
    LogoComponent,
    MenuComponent,
    MenuItemComponent,
    RouterLink,
    RouterLinkActive,
    TooltipDirective,
    TranslatePipe,
  ],
  selector: 'app-sidebar',
  styleUrl: 'sidebar.component.scss',
  templateUrl: 'sidebar.component.html',
  host: { '[class.collapsed]': 'collapsed()' },
})
export class SidebarComponent {
  readonly collapsed = input(false);

  protected readonly items = NAVIGATION;
  protected readonly appName = inject(APP_NAME);
  private readonly router = inject(Router);

  private readonly path = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => pathOf(event.urlAfterRedirects)),
    ),
    { initialValue: pathOf(this.router.url) },
  );
  private readonly toggled = signal<Record<string, boolean>>({});

  protected holdsCurrentPage(item: NavItem): boolean {
    const path = this.path();
    return !!item.children?.some(
      (child) => path === child.link || path.startsWith(`${child.link}/`),
    );
  }

  protected isOpen(item: NavItem): boolean {
    return this.toggled()[item.labelKey] ?? this.holdsCurrentPage(item);
  }

  protected toggle(item: NavItem): void {
    const open = !this.isOpen(item);
    this.toggled.update((toggled) => ({ ...toggled, [item.labelKey]: open }));
  }
}

function pathOf(url: string): string {
  return url.split(/[?#]/)[0];
}
