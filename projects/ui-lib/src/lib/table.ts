import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface TableColumn {
  readonly key: string;
  readonly header: string;
}

export type TableActionType = 'view' | 'delete';

export interface TableAction<T> {
  readonly action: TableActionType;
  readonly row: T;
}

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [],
  templateUrl: './table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent<T extends Record<string, unknown>> {
  readonly columns = input<readonly TableColumn[]>([]);
  readonly rows = input<readonly T[]>([]);
  readonly loading = input<boolean>(false);
  readonly emptyMessage = input<string>('No hay registros para mostrar.');
  readonly errorMessage = input<string | null>(null);
  readonly actionTriggered = output<TableAction<T>>();

  protected readonly skeletonRows = [0, 1, 2, 3, 4];

  public getCellValue(row: T, key: string): string {
    const raw = row[key];
    if (raw === null || raw === undefined) {
      return '-';
    }
    if (typeof raw === 'object') {
      const named = raw as { name?: unknown };
      return typeof named.name === 'string' ? named.name : JSON.stringify(raw);
    }
    return String(raw);
  }

  public triggerAction(action: TableActionType, row: T): void {
    this.actionTriggered.emit({ action, row });
  }
}
