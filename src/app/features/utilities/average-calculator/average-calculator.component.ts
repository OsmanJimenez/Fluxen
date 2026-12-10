import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { AVERAGE_CALCULATOR_DEFINITION } from './average-calculator.definition';
import { computeAverageStats } from './average-calculator.logic';

@Component({
  selector: 'fx-average-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './average-calculator.component.html',
  styleUrl: './average-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AverageCalculatorComponent {
  readonly def = AVERAGE_CALCULATOR_DEFINITION;
  readonly raw = signal('12, 18, 25, 30, 18, 42');
  readonly result = computed(() => computeAverageStats(this.raw()));
  readonly summaryText = computed(() => `Media: ${this.result().mean.toFixed(4)} | Mediana: ${this.result().median} | Suma: ${this.result().sum} | N: ${this.result().count}`);
}
