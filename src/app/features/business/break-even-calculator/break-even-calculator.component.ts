import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BREAK_EVEN_CALCULATOR_DEFINITION } from './break-even-calculator.definition';
import { calculateBreakEven } from './break-even-calculator.logic';

@Component({
  selector: 'fx-feat-break-even-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './break-even-calculator.component.html',
  styleUrl: './break-even-calculator.component.scss',
})
export class BreakEvenCalculatorComponent {
  readonly definition = BREAK_EVEN_CALCULATOR_DEFINITION;

  readonly fixedCosts = signal(12000);
  readonly pricePerUnit = signal(50);
  readonly variableCost = signal(20);
  readonly targetProfit = signal(3000);

  readonly evaluation = computed(() => {
    try {
      const data = calculateBreakEven({ fixedCosts: this.fixedCosts(), pricePerUnit: this.pricePerUnit(), variableCost: this.variableCost(), targetProfit: this.targetProfit() });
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
