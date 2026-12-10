import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BMI_CALCULATOR_DEFINITION } from './bmi-calculator.definition';
import { computeBmi } from './bmi-calculator.logic';

@Component({
  selector: 'fx-bmi-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './bmi-calculator.component.html',
  styleUrl: './bmi-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BmiCalculatorComponent {
  readonly def = BMI_CALCULATOR_DEFINITION;
  readonly weightKg = signal(70);
  readonly heightCm = signal(175);
  readonly result = computed(() => computeBmi(this.weightKg(), this.heightCm()));
  readonly summaryText = computed(() => `IMC: ${this.result().bmi.toFixed(1)} (${this.result().category}) | Peso saludable: ${this.result().healthyMinKg.toFixed(1)}–${this.result().healthyMaxKg.toFixed(1)} kg`);
}
