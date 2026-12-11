import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ConfirmService } from '../../../core/confirm/confirm.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import { AccordionItemComponent } from '../../../shared/accordion/accordion-item.component';
import {
  Breadcrumb,
  BreadcrumbsComponent,
} from '../../../shared/breadcrumbs/breadcrumbs.component';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { CardComponent } from '../../../shared/card/card.component';
import { DialogService, DialogSize } from '../../../shared/dialog/dialog.service';
import { DialogActionsComponent } from '../../../shared/dialog/dialog-actions.component';
import { MenuComponent } from '../../../shared/menu/menu.component';
import { MenuItemComponent } from '../../../shared/menu/menu-item.component';
import { TabComponent, TabsComponent } from '../../../shared/tabs/tabs.component';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-design-system-layout',
  imports: [
    AccordionItemComponent,
    BreadcrumbsComponent,
    ButtonComponent,
    ButtonGroupComponent,
    CardComponent,
    DemoPanelsComponent,
    DialogActionsComponent,
    MenuComponent,
    MenuItemComponent,
    TabComponent,
    TabsComponent,
    TranslatePipe,
  ],
  styleUrl: 'layout.component.scss',
  templateUrl: 'layout.component.html',
})
export class LayoutComponent {
  protected readonly breadcrumbs: Breadcrumb[] = [
    { labelKey: 'pages.base.title', link: '/design-system/layout' },
    { labelKey: 'pages.designSystem.title', link: '/design-system/layout' },
    { labelKey: 'pages.designSystem.nav.layout' },
  ];
  protected readonly accordionHeadings = [
    'pages.designSystem.toggles.radioOptions.one',
    'pages.designSystem.toggles.radioOptions.two',
    'pages.designSystem.toggles.radioOptions.three',
  ];

  protected readonly checkMenuOptions = [
    'pages.designSystem.layout.checkMenu.name',
    'pages.designSystem.layout.checkMenu.email',
    'pages.designSystem.layout.checkMenu.city',
  ];
  protected readonly checkMenuSelected = signal(
    new Set([
      'pages.designSystem.layout.checkMenu.name',
      'pages.designSystem.layout.checkMenu.email',
    ]),
  );

  protected toggleCheckMenu(option: string): void {
    this.checkMenuSelected.update((selected) => {
      const next = new Set(selected);
      if (!next.delete(option)) next.add(option);
      return next;
    });
  }

  protected accordionName(scheme?: string): string {
    return `design-system-accordion-${scheme ?? 'default'}`;
  }

  private readonly dialogs = inject(DialogService);
  private readonly confirm = inject(ConfirmService);
  private readonly notifications = inject(NotificationService);
  private readonly sampleDialog = viewChild.required<TemplateRef<unknown>>('sampleDialog');
  protected readonly dialogSizes: DialogSize[] = ['sm', 'md', 'lg', 'xl'];
  protected readonly dialogSizeLabels: Record<DialogSize, string> = {
    sm: 'pages.designSystem.dialogs.sizes.sm',
    md: 'pages.designSystem.dialogs.sizes.md',
    lg: 'pages.designSystem.dialogs.sizes.lg',
    xl: 'pages.designSystem.dialogs.sizes.xl',
  };

  protected openDialog(size: DialogSize): void {
    this.dialogs.open(this.sampleDialog(), { titleKey: 'pages.designSystem.dialogs.title', size });
  }

  protected async confirmDelete(): Promise<void> {
    if (await this.confirm.ask()) this.notifications.success('deleted', 'item');
  }
}
