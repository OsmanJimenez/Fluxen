import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CALORIE_CALCULATOR_DEFINITION } from './calorie-calculator.definition';
import { computeTdee } from './calorie-calculator.logic';

@Component({
  selector: 'fx-calorie-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './calorie-calculator.component.html',
  styleUrl: './calorie-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalorieCalculatorComponent {
  readonly def = CALORIE_CALCULATOR_DEFINITION;
  readonly sex = signal<'male' | 'female'>('male');
  readonly age = signal(30);
  readonly weightKg = signal(75);
  readonly heightCm = signal(175);
  readonly activity = signal(1.55);
  readonly result = computed(() => computeTdee(this.sex(), this.age(), this.weightKg(), this.heightCm(), this.activity()));
  readonly summaryText = computed(() => `BMR: ${Math.round(this.result().bmr)} kcal | Mantener: ${Math.round(this.result().maintain)} kcal | Déficit: ${Math.round(this.result().lose)} kcal`);
}
