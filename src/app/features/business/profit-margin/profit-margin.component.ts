import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PROFIT_MARGIN_DEFINITION } from './profit-margin.definition';
import { calculateProfitMargin } from './profit-margin.logic';

@Component({
  selector: 'fx-feat-profit-margin',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profit-margin.component.html',
  styleUrl: './profit-margin.component.scss',
})
export class ProfitMarginComponent {
  readonly definition = PROFIT_MARGIN_DEFINITION;

  readonly cost = signal(60);
  readonly price = signal(100);
  readonly units = signal(100);

  readonly evaluation = computed(() => {
    try {
      const data = calculateProfitMargin({ cost: this.cost(), price: this.price(), units: this.units() });
      const summaryText = data.metrics.map((m) => `${m.label}: ${m.value}`).join('\n');
      return { data, summaryText, error: null };
    } catch (err) {
      return {
        data: null,
        summaryText: '',
        error: err instanceof Error ? err.message : 'Valores inválidos.',
      };
    }
  });

  onNum(target: { set(v: number): void }, event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) target.set(val);
  }
}
