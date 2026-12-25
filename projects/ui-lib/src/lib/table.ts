import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface TableColumn {
  /** Clave del campo que se lee de cada fila. */
  readonly key: string;

  /** Encabezado visible para la columna. */
  readonly header: string;
}

export type TableActionType = 'view' | 'delete';

export interface TableAction<T> {
  /** Acción solicitada por el usuario. */
  readonly action: TableActionType;

  /** Registro sobre el que se ejecutó la acción. */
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
  /** Columnas y campos que se renderizan en la tabla. */
  readonly columns = input<readonly TableColumn[]>([]);

  /** Registros que se muestran en el cuerpo de la tabla. */
  readonly rows = input<readonly T[]>([]);

  /** Sustituye las filas por placeholders durante la carga. */
  readonly loading = input<boolean>(false);

  /** Mensaje que se muestra cuando no hay registros. */
  readonly emptyMessage = input<string>('No hay registros para mostrar.');

  /** Mensaje de error opcional que sustituye el contenido de la tabla. */
  readonly errorMessage = input<string | null>(null);

  /** Emite las acciones de fila junto con el registro correspondiente. */
  readonly actionTriggered = output<TableAction<T>>();

  protected readonly skeletonRows = [0, 1, 2, 3, 4];

  /** Convierte el valor de una celda a texto legible. */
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

  /** Emite una acción de fila con el registro asociado. */
  public triggerAction(action: TableActionType, row: T): void {
    this.actionTriggered.emit({ action, row });
  }
}
