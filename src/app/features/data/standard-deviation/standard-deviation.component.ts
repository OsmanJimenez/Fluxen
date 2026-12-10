import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { STANDARD_DEVIATION_DEFINITION } from './standard-deviation.definition';
import { calculateStandardDeviation } from './standard-deviation.logic';

@Component({
  selector: 'fx-feat-standard-deviation',
  standalone: true,
  imports: [FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './standard-deviation.component.html',
  styleUrl: './standard-deviation.component.scss',
})
export class StandardDeviationComponent {
  readonly definition = STANDARD_DEVIATION_DEFINITION;
  readonly rawNumbers = signal('2, 4, 4, 4, 5, 5, 7, 9');
  readonly evalState = computed(() => {
    try { return { data: calculateStandardDeviation(this.rawNumbers()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'Datos inválidos.' }; }
  });
  onInput(e: Event): void { this.rawNumbers.set((e.target as HTMLTextAreaElement).value); }
}
