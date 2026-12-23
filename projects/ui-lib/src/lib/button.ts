import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  /** Texto visible del botón. */
  readonly label = input<string>('');

  /** Estilo visual del botón. */
  readonly variant = input<ButtonVariant>('primary');

  /** Tamaño del botón ('sm' | 'md' | 'lg'). */
  readonly size = input<ButtonSize>('md');

  /** Bloquea la interacción del botón cuando es true. */
  readonly disabled = input<boolean>(false);

  /** Muestra un spinner inline y bloquea el clic cuando es true. */
  readonly loading = input<boolean>(false);

  /** Emite solo cuando el botón no está deshabilitado ni en estado loading. */
  readonly clicked = output<void>();

  /** Indica si el botón debe bloquear clics e interacción. */
  protected readonly isBlocked = computed(() => this.disabled() || this.loading());

  /** Calcula clases Tailwind v3 por variante, tamaño y estado. */
  protected readonly buttonClasses = computed(() => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-lime-400';

    const sizeMap: Record<ButtonSize, string> = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-6 py-3 text-base',
    };

    const variantMap: Record<ButtonVariant, string> = {
      primary: 'bg-lime-400 text-slate-950 hover:bg-lime-300',
      secondary:
        'bg-slate-800 text-cyan-200 border border-cyan-500/40 hover:bg-slate-700',
      danger: 'bg-rose-600 text-white hover:bg-rose-500',
    };

    const stateClasses = this.isBlocked()
      ? 'opacity-60 cursor-not-allowed'
      : 'cursor-pointer';

    return `${base} ${sizeMap[this.size()]} ${variantMap[this.variant()]} ${stateClasses}`;
  });

  /** Maneja el clic y emite `clicked` únicamente si está habilitado y sin carga. */
  public handleClick(): void {
    if (this.isBlocked()) {
      return;
    }
    this.clicked.emit();
  }
}




