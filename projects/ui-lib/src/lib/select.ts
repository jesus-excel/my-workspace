import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';

export interface SelectOption {
  /** Texto visible de la opción. */
  readonly label: string;

  /** Valor asociado que se entrega al seleccionar la opción. */
  readonly value: string;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  imports: [],
  templateUrl: './select.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent {
  /** Opciones disponibles en el control. */
  readonly options = input<readonly SelectOption[]>([]);

  /** Etiqueta visible del control. */
  readonly label = input<string>('');

  /** Identificador opcional para asociar la etiqueta con el select. */
  readonly controlId = input<string>('');

  /** Texto de la opción que representa un valor sin selección. */
  readonly placeholder = input<string>('Seleccionar...');

  /** Muestra el estado visual de carga y bloquea el control. */
  readonly loading = input<boolean>(false);

  /** Bloquea la interacción con el control. */
  readonly disabled = input<boolean>(false);

  /** Valor seleccionado; `null` representa el placeholder. */
  readonly value = model<string | null>(null);

  /** Emite el objeto completo cuando se elige una opción no vacía. */
  readonly selectionChange = output<SelectOption>();

  protected readonly isBlocked = computed(() => this.disabled() || this.loading());

  protected readonly selectClasses = computed(() => {
    const base =
      'w-full rounded-lg border bg-slate-900 px-3.5 py-2.5 text-sm text-slate-100 transition focus:outline-none focus:ring-2 focus:ring-lime-400';
    const state = this.isBlocked()
      ? 'border-slate-800 opacity-60 cursor-not-allowed'
      : 'border-cyan-500/40 hover:border-lime-400 cursor-pointer';

    return `${base} ${state}`;
  });

  /** Actualiza el modelo y emite la opción al cambiar la selección. */
  public onSelectChange(event: Event): void {
    if (this.isBlocked()) {
      return;
    }

    const selectEl = event.target as HTMLSelectElement;
    const selectedVal = selectEl.value;

    if (!selectedVal) {
      this.value.set(null);
      return;
    }

    const found = this.options().find((option) => option.value === selectedVal);
    if (found) {
      this.value.set(found.value);
      this.selectionChange.emit(found);
    }
  }
}
