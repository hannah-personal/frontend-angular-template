import { ButtonVariant } from '../button/button.component';
import { ChipVariant } from '../chip/chip.component';
import { IconName } from '../icon/icons';

export type FieldKey<T> = Extract<keyof T, string>;

export type SortDirection = 'asc' | 'desc';
export type SortValue = string | number | boolean | null | undefined;

export interface TableSort {
  key: string;
  direction: SortDirection;
}

interface BaseColumn<T> {
  headerKey: string;
  hidden?: boolean;
  sortable?: boolean;
  sortValue?: (row: T) => SortValue;
  align?: 'start' | 'center' | 'end';
  width?: string;
}

export interface TextColumn<T> extends BaseColumn<T> {
  type?: 'text';
  key: FieldKey<T>;
}

export interface NumberColumn<T> extends BaseColumn<T> {
  type: 'number';
  key: FieldKey<T>;
  format?: Intl.NumberFormatOptions;
}

export interface DateColumn<T> extends BaseColumn<T> {
  type: 'date';
  key: FieldKey<T>;
}

export interface AvatarColumn<T> extends BaseColumn<T> {
  type: 'avatar';
  key: FieldKey<T>;
}

export interface TableIcon {
  name: IconName;
  labelKey: string;
  variant?: ChipVariant;
  filled?: boolean;
}

export interface IconColumn<T> extends BaseColumn<T> {
  type: 'icon';
  key: FieldKey<T>;
  icon: (row: T) => TableIcon | undefined;
}

export interface TableChip {
  labelKey: string;
  variant?: ChipVariant;
  icon?: IconName;
}

export interface ChipColumn<T> extends BaseColumn<T> {
  type: 'chip';
  key: FieldKey<T>;
  chip: (row: T) => TableChip | undefined;
}

export interface TableAction<T> {
  id: string;
  labelKey: string;
  icon?: IconName;
  variant?: ButtonVariant;
  hidden?: (row: T) => boolean;
}

export interface ActionsColumn<T> extends BaseColumn<T> {
  type: 'actions' | 'menu';
  key: string;
  actions: TableAction<T>[];
}

export function isActionsColumn<T>(column: TableColumn<T>): column is ActionsColumn<T> {
  return column.type === 'actions' || column.type === 'menu';
}

export type TableColumn<T> =
  | TextColumn<T>
  | NumberColumn<T>
  | DateColumn<T>
  | AvatarColumn<T>
  | IconColumn<T>
  | ChipColumn<T>
  | ActionsColumn<T>;

export interface TableActionEvent<T> {
  id: string;
  row: T;
}
