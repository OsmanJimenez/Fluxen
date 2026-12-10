import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ROAS_CALCULATOR_DEFINITION } from './roas-calculator.definition';
import { calculateRoas } from './roas-calculator.logic';

@Component({
  selector: 'fx-feat-roas-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './roas-calculator.component.html',
  styleUrl: './roas-calculator.component.scss',
})
export class RoasCalculatorComponent {
  readonly definition = ROAS_CALCULATOR_DEFINITION;

  readonly adRevenue = signal(8400);
  readonly adSpend = signal(2000);
  readonly grossMarginPercent = signal(50);

  readonly evaluation = computed(() => {
    try {
      const data = calculateRoas({ adRevenue: this.adRevenue(), adSpend: this.adSpend(), grossMarginPercent: this.grossMarginPercent() });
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
