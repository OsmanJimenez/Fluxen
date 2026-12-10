import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REVENUE_CALCULATOR_DEFINITION } from './revenue-calculator.definition';
import { calculateRevenueProjection } from './revenue-calculator.logic';

@Component({
  selector: 'fx-feat-revenue-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './revenue-calculator.component.html',
  styleUrl: './revenue-calculator.component.scss',
})
export class RevenueCalculatorComponent {
  readonly definition = REVENUE_CALCULATOR_DEFINITION;

  readonly unitsPerMonth = signal(120);
  readonly pricePerUnit = signal(49);
  readonly monthlyGrowthPercent = signal(10);
  readonly months = signal(12);

  readonly evaluation = computed(() => {
    try {
      const data = calculateRevenueProjection({ unitsPerMonth: this.unitsPerMonth(), pricePerUnit: this.pricePerUnit(), monthlyGrowthPercent: this.monthlyGrowthPercent(), months: this.months() });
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
