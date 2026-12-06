import { ChangeDetectionStrategy, Component, inject, TemplateRef, viewChild } from '@angular/core';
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
  selector: 'app-style-demo-layout',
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
    { labelKey: 'pages.base.title', link: '/styledemo/layout' },
    { labelKey: 'pages.styleDemo.title', link: '/styledemo/layout' },
    { labelKey: 'pages.styleDemo.nav.layout' },
  ];
  protected readonly accordionHeadings = [
    'pages.styleDemo.toggles.radioOptions.one',
    'pages.styleDemo.toggles.radioOptions.two',
    'pages.styleDemo.toggles.radioOptions.three',
  ];

  protected accordionName(scheme?: string): string {
    return `style-demo-accordion-${scheme ?? 'default'}`;
  }

  private readonly dialogs = inject(DialogService);
  private readonly confirm = inject(ConfirmService);
  private readonly notifications = inject(NotificationService);
  private readonly sampleDialog = viewChild.required<TemplateRef<unknown>>('sampleDialog');
  protected readonly dialogSizes: DialogSize[] = ['sm', 'md', 'lg', 'xl'];
  protected readonly dialogSizeLabels: Record<DialogSize, string> = {
    sm: 'pages.styleDemo.dialogs.sizes.sm',
    md: 'pages.styleDemo.dialogs.sizes.md',
    lg: 'pages.styleDemo.dialogs.sizes.lg',
    xl: 'pages.styleDemo.dialogs.sizes.xl',
  };

  protected openDialog(size: DialogSize): void {
    this.dialogs.open(this.sampleDialog(), { titleKey: 'pages.styleDemo.dialogs.title', size });
  }

  protected async confirmDelete(): Promise<void> {
    if (await this.confirm.ask()) this.notifications.success('deleted', 'item');
  }
}
