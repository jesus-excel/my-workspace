import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type CardElevation = 'flat' | 'raised' | 'outlined';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [],
  templateUrl: './card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  readonly title = input<string>('');
  readonly subtitle = input<string | null>(null);
  readonly elevation = input<CardElevation>('outlined');
  readonly headerClicked = output<void>();

  protected readonly containerClasses = computed(() => {
    const base = 'rounded-xl overflow-hidden transition';
    const elevationMap: Record<CardElevation, string> = {
      flat: 'bg-slate-900/90',
      raised: 'bg-slate-900 shadow-xl shadow-lime-500/10 border border-slate-800',
      outlined: 'bg-slate-900/95 border border-lime-400/35',
    };

    return `${base} ${elevationMap[this.elevation()]}`;
  });

  public onHeaderClick(): void {
    this.headerClicked.emit();
  }
}
