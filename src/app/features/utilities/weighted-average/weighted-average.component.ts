import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WEIGHTED_AVERAGE_DEFINITION } from './weighted-average.definition';
import { computeWeightedAverage } from './weighted-average.logic';

@Component({
  selector: 'fx-weighted-average',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './weighted-average.component.html',
  styleUrl: './weighted-average.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeightedAverageComponent {
  readonly def = WEIGHTED_AVERAGE_DEFINITION;
  readonly raw = signal('90, 3\n80, 2\n95, 5');
  readonly result = computed(() => computeWeightedAverage(this.raw()));
  readonly summaryText = computed(() => `Promedio ponderado: ${this.result().weightedMean.toFixed(4)} (peso total: ${this.result().totalWeight})`);
}
