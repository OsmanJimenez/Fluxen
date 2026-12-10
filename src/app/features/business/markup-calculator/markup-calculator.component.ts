import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MARKUP_CALCULATOR_DEFINITION } from './markup-calculator.definition';
import { calculateMarkup } from './markup-calculator.logic';

@Component({
  selector: 'fx-feat-markup-calculator',
  standalone: true,
  imports: [AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './markup-calculator.component.html',
  styleUrl: './markup-calculator.component.scss',
})
export class MarkupCalculatorComponent {
  readonly definition = MARKUP_CALCULATOR_DEFINITION;

  readonly cost = signal(80);
  readonly markupPercent = signal(50);

  readonly evaluation = computed(() => {
    try {
      const data = calculateMarkup({ cost: this.cost(), markupPercent: this.markupPercent() });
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
