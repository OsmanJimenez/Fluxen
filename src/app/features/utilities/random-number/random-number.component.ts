import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_NUMBER_DEFINITION } from './random-number.definition';
import { generateRandomNumbers } from './random-number.logic';
@Component({
  selector: 'fx-random-number',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './random-number.component.html',
  styleUrl: './random-number.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomNumberComponent {
  readonly def = RANDOM_NUMBER_DEFINITION;
  readonly min = signal(1);
  readonly max = signal(100);
  readonly count = signal(10);
  readonly unique = signal(true);
  readonly sorted = signal(false);
  readonly numbers = signal(generateRandomNumbers(1, 100, 10, true, false));
  readonly text = computed(() => this.numbers().join(', '));
  generate() { this.numbers.set(generateRandomNumbers(this.min(), this.max(), this.count(), this.unique(), this.sorted())); }
}
