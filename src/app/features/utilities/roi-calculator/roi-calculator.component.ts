import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ROI_CALCULATOR_DEFINITION } from './roi-calculator.definition';
import { computeRoi } from './roi-calculator.logic';

@Component({
  selector: 'fx-roi-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './roi-calculator.component.html',
  styleUrl: './roi-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoiCalculatorComponent {
  readonly def = ROI_CALCULATOR_DEFINITION;
  readonly invested = signal(10000);
  readonly returned = signal(14500);
  readonly years = signal(2);
  readonly result = computed(() => computeRoi(this.invested(), this.returned(), this.years()));
  readonly summaryText = computed(() => `ROI: ${this.result().roiPct.toFixed(2)}% | Anualizado: ${this.result().annualizedPct.toFixed(2)}% | Ganancia: ${this.result().netProfit.toFixed(2)}`);
}
