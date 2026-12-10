import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CPC_CALCULATOR_DEFINITION } from './cpc-calculator.definition';
import { calculateCpc } from './cpc-calculator.logic';

@Component({
  selector: 'fx-feat-cpc-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cpc-calculator.component.html',
  styleUrl: './cpc-calculator.component.scss',
})
export class CpcCalculatorComponent {
  readonly definition = CPC_CALCULATOR_DEFINITION;

  readonly adSpend = signal(640);
  readonly clicks = signal(800);
  readonly targetClicks = signal(2500);

  readonly evaluation = computed(() => {
    try {
      const data = calculateCpc({ adSpend: this.adSpend(), clicks: this.clicks(), targetClicks: this.targetClicks() });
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
