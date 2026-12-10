import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_BASE64_DEFINITION } from './random-base64.definition';
import { generateRandomKeyBatch } from './random-base64.logic';

@Component({
  selector: 'fx-feat-random-base64',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './random-base64.component.html',
  styleUrl: './random-base64.component.scss',
})
export class RandomBase64Component {
  readonly definition = RANDOM_BASE64_DEFINITION;
  readonly presets = [16, 24, 32, 48, 64] as const;

  readonly byteLength = signal(32);
  readonly count = signal(3);
  readonly nonce = signal(0);

  readonly keys = computed(() => {
    this.nonce();
    return generateRandomKeyBatch(this.byteLength(), this.count());
  });

  setPreset(bytes: number): void {
    this.byteLength.set(bytes);
  }

  onBytesInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.byteLength.set(Math.max(4, Math.min(256, Math.round(val))));
  }

  onCountInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.count.set(Math.max(1, Math.min(20, Math.round(val))));
  }

  regenerate(): void {
    this.nonce.update((v) => v + 1);
  }
}
