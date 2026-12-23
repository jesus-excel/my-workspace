import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';

export interface SelectOption {
  readonly label: string;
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
  readonly options = input<readonly SelectOption[]>([]);
  readonly label = input<string>('');
  readonly placeholder = input<string>('Seleccionar...');
  readonly loading = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly value = model<string | null>(null);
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
