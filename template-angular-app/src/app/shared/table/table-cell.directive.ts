import { Directive, inject, input, TemplateRef } from '@angular/core';

export interface TableCellContext<T> {
  $implicit: T;
}

@Directive({ selector: 'ng-template[appTableCell]' })
export class TableCellDirective<T> {
  readonly key = input.required<string>({ alias: 'appTableCell' });
  readonly appTableCellOf = input<readonly T[]>([]);

  readonly template = inject<TemplateRef<TableCellContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    directive: TableCellDirective<T>,
    context: unknown,
  ): context is TableCellContext<T> {
    return context !== undefined;
  }
}
