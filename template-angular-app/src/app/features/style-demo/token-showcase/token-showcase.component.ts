import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ConfirmService } from '../../../core/confirm/confirm.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import { ButtonComponent, ButtonVariant } from '../../../shared/button/button.component';
import { ButtonGroupComponent } from '../../../shared/button-group/button-group.component';
import { CardComponent } from '../../../shared/card/card.component';
import { CheckboxComponent } from '../../../shared/checkbox/checkbox.component';
import { DialogService, DialogSize } from '../../../shared/dialog/dialog.service';
import { DialogActionsComponent } from '../../../shared/dialog/dialog-actions.component';
import {
  MultiSelectComponent,
  MultiSelectOption,
} from '../../../shared/multi-select/multi-select.component';
import { SelectComponent } from '../../../shared/select/select.component';
import { SpinnerComponent } from '../../../shared/spinner/spinner.component';
import { SwitchComponent } from '../../../shared/switch/switch.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-token-showcase',
  imports: [
    ButtonComponent,
    CardComponent,
    CheckboxComponent,
    ButtonGroupComponent,
    DialogActionsComponent,
    MultiSelectComponent,
    SelectComponent,
    SpinnerComponent,
    SwitchComponent,
    TranslatePipe,
  ],
  styleUrl: 'token-showcase.component.scss',
  templateUrl: 'token-showcase.component.html',
  host: { '[style.color-scheme]': 'scheme()' },
})
export class TokenShowcaseComponent {
  readonly scheme = input<'light' | 'dark'>();

  protected readonly notifications = inject(NotificationService);
  private readonly dialogs = inject(DialogService);
  private readonly confirm = inject(ConfirmService);
  private readonly sampleDialog = viewChild.required<TemplateRef<unknown>>('sampleDialog');

  protected readonly colors = [
    '--color-bg',
    '--color-surface',
    '--color-text',
    '--color-text-muted',
    '--color-border',
    '--color-focus',
    '--color-primary',
    '--color-on-primary',
    '--color-danger',
    '--color-on-danger',
    '--color-success',
    '--color-on-success',
    '--color-info',
    '--color-on-info',
    '--color-warning',
    '--color-on-warning',
  ];
  protected readonly spaces = [
    '--space-1',
    '--space-2',
    '--space-3',
    '--space-4',
    '--space-5',
    '--space-6',
  ];
  protected readonly fontSizes = [
    { token: '--font-size-sm', display: false },
    { token: '--font-size-md', display: false },
    { token: '--font-size-lg', display: false },
    { token: '--font-size-xl', display: false },
    { token: '--font-size-display', display: true },
  ];
  protected readonly displaySample = 'Aa';
  protected readonly radiusToken = '--radius';
  protected readonly shadowToken = '--shadow';
  protected readonly controlTokens = '--control-width × --control-height';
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

  protected readonly selectOptions: MultiSelectOption<ButtonVariant>[] = [
    { value: 'primary', labelKey: 'pages.styleDemo.buttons.primary' },
    { value: 'secondary', labelKey: 'pages.styleDemo.buttons.secondary' },
    { value: 'danger', labelKey: 'pages.styleDemo.buttons.danger' },
    { value: 'success', labelKey: 'pages.styleDemo.buttons.success' },
    { value: 'info', labelKey: 'pages.styleDemo.buttons.info' },
    { value: 'warning', labelKey: 'pages.styleDemo.buttons.warning' },
  ];
  protected readonly selectedVariants = signal<ButtonVariant[]>([]);

  protected readonly saving = signal(false);

  protected simulateSave(): void {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }

  protected cssVar(token: string): string {
    return `var(${token})`;
  }
}
