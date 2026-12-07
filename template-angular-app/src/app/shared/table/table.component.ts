import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  output,
  viewChildren,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { LanguageService } from '../../core/i18n/language.service';
import { AvatarComponent } from '../avatar/avatar.component';
import { ButtonComponent } from '../button/button.component';
import { fromIsoDate } from '../calendar/iso-date';
import { ChipComponent } from '../chip/chip.component';
import { IconComponent } from '../icon/icon.component';
import { IconName } from '../icon/icons';
import { InputComponent } from '../input/input.component';
import { InputGroupComponent } from '../input-group/input-group.component';
import { MenuComponent } from '../menu/menu.component';
import { MenuItemComponent } from '../menu/menu-item.component';
import { SelectComponent, SelectOption } from '../select/select.component';
import { SpinnerComponent } from '../spinner/spinner.component';
import { TooltipDirective } from '../tooltip/tooltip.directive';
import { TableCellDirective } from './table-cell.directive';
import {
  ActionsColumn,
  isActionsColumn,
  SortValue,
  TableAction,
  TableActionEvent,
  TableColumn,
  TableSort,
} from './table-column';
import { matchesSearch, normalizeSearch, searchTerms } from './table-search';

type Comparable = string | number | null | undefined;

function compare(a: Comparable, b: Comparable, collator: Intl.Collator, direction: number): number {
  const aEmpty = a === null || a === undefined || a === '';
  const bEmpty = b === null || b === undefined || b === '';
  if (aEmpty || bEmpty) return aEmpty === bEmpty ? 0 : aEmpty ? 1 : -1;
  const result =
    typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a), String(b));
  return result * direction;
}

function comparable(value: SortValue): Comparable {
  return typeof value === 'boolean' ? Number(value) : value;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-table',
  imports: [
    AvatarComponent,
    ButtonComponent,
    ChipComponent,
    IconComponent,
    InputComponent,
    InputGroupComponent,
    MenuComponent,
    MenuItemComponent,
    NgTemplateOutlet,
    RouterLink,
    SelectComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
  ],
  templateUrl: 'table.component.html',
  styleUrl: 'table.component.scss',
})
export class TableComponent<T> {
  readonly rows = input.required<readonly T[]>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  readonly label = input.required<string>();
  readonly pageSize = model<number>();
  readonly pageSizes = input<readonly number[]>([10, 20, 50, 100]);
  readonly sort = model<TableSort | null>(null);
  readonly page = model(1);
  readonly filterable = input(false, { transform: booleanAttribute });
  readonly filter = model('');
  readonly columnPicker = input(false, { transform: booleanAttribute });
  readonly hiddenColumns = model<readonly string[]>([]);
  readonly trackBy = input<(row: T) => unknown>((row) => row);
  readonly rowLabel = input<(row: T) => string>();
  readonly rowLink = input<(row: T) => string>();
  readonly loading = input(false, { transform: booleanAttribute });
  readonly maxHeight = input<string>();
  readonly action = output<TableActionEvent<T>>();

  private readonly cellTemplates = contentChildren(TableCellDirective);
  private readonly pageButtonRefs = viewChildren<ElementRef<HTMLButtonElement>>('pageButton');
  private readonly locale = inject(LanguageService).language;
  private readonly translate = inject(TranslateService);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);

  protected readonly pickableColumns = computed(() =>
    this.columns().filter((column) => !column.hidden && !isActionsColumn(column)),
  );
  protected readonly userHidden = computed(() => new Set(this.hiddenColumns()));
  protected readonly shownPickableCount = computed(
    () => this.pickableColumns().filter((column) => !this.userHidden().has(column.key)).length,
  );
  protected readonly visibleColumns = computed(() =>
    this.columns().filter(
      (column) => !column.hidden && (isActionsColumn(column) || !this.userHidden().has(column.key)),
    ),
  );

  protected readonly linkColumn = computed(() =>
    this.rowLink() ? this.visibleColumns().find((column) => !isActionsColumn(column))?.key : null,
  );
  protected readonly templates = computed(
    () => new Map(this.cellTemplates().map((cell) => [cell.key(), cell.template])),
  );

  private readonly searchIndex = computed(() => {
    if (!this.filterable()) return [];
    this.locale();
    const columns = this.visibleColumns().filter((column) => !isActionsColumn(column));
    const formats = columns.map((column) => this.formatter(column));
    return this.rows().map((row) =>
      columns
        .flatMap((column, i) => this.searchText(column, row, formats[i]))
        .filter(Boolean)
        .map(normalizeSearch),
    );
  });

  private readonly filteredRows = computed(() => {
    const rows = this.rows();
    const terms = this.filterable() ? searchTerms(this.filter()) : [];
    if (!terms.length) return rows;
    const index = this.searchIndex();
    return rows.filter((_, i) => matchesSearch(index[i], terms));
  });

  private readonly sortedRows = computed(() => {
    const rows = this.filteredRows();
    const sort = this.sort();
    const column = sort && this.columns().find((candidate) => candidate.key === sort.key);
    if (!sort || !column) return rows;
    const collator = new Intl.Collator(this.locale(), { numeric: true, sensitivity: 'base' });
    const direction = sort.direction === 'asc' ? 1 : -1;
    return rows
      .map((row) => ({ row, value: comparable(this.sortValue(column, row)) }))
      .sort((a, b) => compare(a.value, b.value, collator, direction))
      .map(({ row }) => row);
  });

  protected readonly size = computed(() => {
    const size = this.pageSize();
    return size && size > 0 ? Math.floor(size) : undefined;
  });
  protected readonly pageCount = computed(() => {
    const size = this.size();
    return size ? Math.max(1, Math.ceil(this.filteredRows().length / size)) : 1;
  });
  protected readonly currentPage = computed(() =>
    Math.min(Math.max(1, this.page()), this.pageCount()),
  );
  protected readonly range = computed(() => {
    const total = this.filteredRows().length;
    const size = this.size() ?? total;
    const from = (this.currentPage() - 1) * size;
    return { from: total ? from + 1 : 0, to: Math.min(from + size, total), total };
  });

  protected readonly pageButtons = computed(() => {
    const page = this.currentPage();
    const last = this.pageCount();
    const buttons: { icon: IconName; labelKey: string; page: number; disabled: boolean }[] = [
      { icon: 'chevrons-left', labelKey: 'layout.table.firstPage', page: 1, disabled: page === 1 },
      {
        icon: 'chevron-left',
        labelKey: 'layout.table.previousPage',
        page: page - 1,
        disabled: page === 1,
      },
      {
        icon: 'chevron-right',
        labelKey: 'layout.table.nextPage',
        page: page + 1,
        disabled: page === last,
      },
      {
        icon: 'chevrons-right',
        labelKey: 'layout.table.lastPage',
        page: last,
        disabled: page === last,
      },
    ];
    return buttons;
  });

  protected readonly pageSizeOptions = computed<SelectOption<number>[]>(() => {
    const sizes = this.pageSizes();
    const size = this.size();
    if (!sizes.length || !size) return [];
    return [...new Set([...sizes, size])]
      .sort((a, b) => a - b)
      .map((value) => ({ value, label: String(value) }));
  });

  protected readonly viewRows = computed(() => {
    const columns = this.visibleColumns();
    const formats = columns.map((column) => this.formatter(column));
    const { from, to } = this.range();
    const rowLabel = this.rowLabel();
    const rowLink = this.rowLink();
    const linkIndex = columns.findIndex((column) => column.key === this.linkColumn());
    return this.sortedRows()
      .slice(Math.max(from - 1, 0), to)
      .map((row) => {
        const text = formats.map((format) => format(row));
        return {
          row,
          text,
          name: rowLabel?.(row) ?? '',
          link: rowLink ? this.router.parseUrl(rowLink(row)) : null,
          linkLabel: rowLabel?.(row) ?? text[linkIndex] ?? '',
        };
      });
  });

  protected toggleSort(column: TableColumn<T>): void {
    const current = this.sort();
    if (current?.key !== column.key) {
      this.sort.set({ key: column.key, direction: 'asc' });
    } else {
      this.sort.set(current.direction === 'asc' ? { key: column.key, direction: 'desc' } : null);
    }
    this.page.set(1);
  }

  protected ariaSort(column: TableColumn<T>): 'ascending' | 'descending' | 'none' | null {
    if (!column.sortable) return null;
    const sort = this.sort();
    if (sort?.key !== column.key) return 'none';
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  }

  protected sortIcon(column: TableColumn<T>): IconName {
    const sort = this.sort();
    if (sort?.key !== column.key) return 'chevrons-up-down';
    return sort.direction === 'asc' ? 'chevron-up' : 'chevron-down';
  }

  protected align(column: TableColumn<T>): string {
    return column.align ?? (column.type === 'number' ? 'end' : 'start');
  }

  protected changePageSize(size: number | null): void {
    if (!size) return;
    const firstRow = Math.max(this.range().from, 1);
    this.pageSize.set(size);
    this.page.set(Math.ceil(firstRow / size));
  }

  protected goTo(page: number, index: number): void {
    this.page.set(Math.min(Math.max(1, page), this.pageCount()));
    afterNextRender(
      () => {
        // The buttons are first, previous, next, last.
        const buttons = this.pageButtonRefs().map((ref) => ref.nativeElement);
        if (!buttons[index]?.disabled) return;
        buttons[index < 2 ? 2 : 1]?.focus();
      },
      { injector: this.injector },
    );
  }

  protected toggleColumn(key: string): void {
    const hidden = this.hiddenColumns();
    if (hidden.includes(key)) {
      this.hiddenColumns.set(hidden.filter((hiddenKey) => hiddenKey !== key));
      return;
    }
    this.hiddenColumns.set([...hidden, key]);
    if (this.sort()?.key === key) this.sort.set(null);
  }

  protected visibleActions(column: ActionsColumn<T>, row: T): TableAction<T>[] {
    return column.actions.filter((action) => !action.hidden?.(row));
  }

  protected runAction(action: TableAction<T>, row: T): void {
    this.action.emit({ id: action.id, row });
  }

  protected applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim();
    if (value === this.filter()) return;
    this.filter.set(value);
    this.page.set(1);
  }

  protected clearFilterIfEmpty(event: Event): void {
    if (!(event.target as HTMLInputElement).value.trim()) this.applyFilter(event);
  }

  private searchText(column: TableColumn<T>, row: T, format: (row: T) => string): string[] {
    switch (column.type) {
      case 'actions':
      case 'menu':
        return [];
      case 'chip': {
        const chip = column.chip(row);
        return chip ? [this.translate.instant(chip.labelKey)] : [];
      }
      case 'icon': {
        const icon = column.icon(row);
        return icon ? [this.translate.instant(icon.labelKey)] : [];
      }
      default:
        return [format(row), String(row[column.key] ?? '')];
    }
  }

  private sortValue(column: TableColumn<T>, row: T): SortValue {
    if (column.sortValue) return column.sortValue(row);
    if (isActionsColumn(column)) return undefined;
    return row[column.key] as SortValue;
  }

  private formatter(column: TableColumn<T>): (row: T) => string {
    switch (column.type) {
      case 'number': {
        const format = new Intl.NumberFormat(this.locale(), column.format);
        return (row) => {
          const value = row[column.key];
          return typeof value === 'number' ? format.format(value) : '';
        };
      }
      case 'date': {
        const format = new Intl.DateTimeFormat(this.locale(), { dateStyle: 'medium' });
        return (row) => {
          const value = row[column.key];
          return typeof value === 'string' && value ? format.format(fromIsoDate(value)) : '';
        };
      }
      case 'actions':
      case 'menu':
      case 'icon':
      case 'chip':
        return () => '';
      default:
        return (row) => String(row[column.key] ?? '');
    }
  }
}
