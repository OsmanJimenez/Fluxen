import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { STATISTICS_CALCULATOR_DEFINITION } from './statistics-calculator.definition';
import { calculateDescriptiveStats } from './statistics-calculator.logic';

@Component({
  selector: 'fx-feat-statistics-calculator',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './statistics-calculator.component.html',
  styleUrl: './statistics-calculator.component.scss',
})
export class StatisticsCalculatorComponent {
  readonly definition = STATISTICS_CALCULATOR_DEFINITION;
  readonly rawNumbers = signal('10, 14, 14, 18, 22, 25, 30');
  readonly evalState = computed(() => {
    try { return { data: calculateDescriptiveStats(this.rawNumbers()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'Datos inválidos.' }; }
  });
  onInput(e: Event): void { this.rawNumbers.set((e.target as HTMLTextAreaElement).value); }
}
