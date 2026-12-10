import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PIN_GENERATOR_DEFINITION } from './pin-generator.definition';
import { generatePins } from './pin-generator.logic';

@Component({
  selector: 'fx-feat-pin-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pin-generator.component.html',
  styleUrl: './pin-generator.component.scss',
})
export class PinGeneratorComponent {
  readonly definition = PIN_GENERATOR_DEFINITION;

  readonly digits = signal(6);
  readonly count = signal(8);
  readonly avoidConsecutiveRepeats = signal(true);
  readonly avoidSequentialRuns = signal(true);
  readonly nonce = signal(0);

  readonly batch = computed(() => {
    this.nonce();
    return generatePins({
      digits: this.digits(),
      count: this.count(),
      avoidConsecutiveRepeats: this.avoidConsecutiveRepeats(),
      avoidSequentialRuns: this.avoidSequentialRuns(),
    });
  });

  readonly allJoined = computed(() => this.batch().pins.join('\n'));

  regenerate(): void {
    this.nonce.update((v) => v + 1);
  }

  onDigitsInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.digits.set(Math.max(4, Math.min(16, Math.round(val))));
  }

  onCountInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.count.set(Math.max(1, Math.min(25, Math.round(val))));
  }
}
