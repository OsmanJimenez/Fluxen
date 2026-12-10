import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SALARY_CALCULATOR_DEFINITION } from './salary-calculator.definition';
import { computeSalaryBreakdown } from './salary-calculator.logic';

@Component({
  selector: 'fx-salary-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './salary-calculator.component.html',
  styleUrl: './salary-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalaryCalculatorComponent {
  readonly def = SALARY_CALCULATOR_DEFINITION;
  readonly mode = signal<'hourly' | 'annual'>('hourly');
  readonly amount = signal(35);
  readonly hoursPerWeek = signal(40);
  readonly weeksPerYear = signal(52);
  readonly result = computed(() => computeSalaryBreakdown(this.mode(), this.amount(), this.hoursPerWeek(), this.weeksPerYear()));
  readonly summaryText = computed(() => `Hora: ${this.result().hourly.toFixed(2)} | Mes: ${this.result().monthly.toFixed(2)} | Año: ${this.result().annual.toFixed(2)}`);
}
