import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_HEX_DEFINITION } from './random-hex.definition';
import { generateRandomHexBatch, HexFormatStyle } from './random-hex.logic';

@Component({
  selector: 'fx-feat-random-hex',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './random-hex.component.html',
  styleUrl: './random-hex.component.scss',
})
export class RandomHexComponent {
  readonly definition = RANDOM_HEX_DEFINITION;

  readonly byteLength = signal(16);
  readonly count = signal(6);
  readonly uppercase = signal(false);
  readonly style = signal<HexFormatStyle>('plain');
  readonly nonce = signal(0);

  readonly batch = computed(() => {
    this.nonce();
    return generateRandomHexBatch({
      byteLength: this.byteLength(),
      count: this.count(),
      uppercase: this.uppercase(),
      style: this.style(),
    });
  });

  readonly allJoined = computed(() => this.batch().values.join('\n'));

  onBytesInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.byteLength.set(Math.max(2, Math.min(256, Math.round(val))));
  }

  onCountInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.count.set(Math.max(1, Math.min(25, Math.round(val))));
  }

  onStyleChange(event: Event): void {
    this.style.set((event.target as HTMLSelectElement).value as HexFormatStyle);
  }

  regenerate(): void {
    this.nonce.update((v) => v + 1);
  }
}
