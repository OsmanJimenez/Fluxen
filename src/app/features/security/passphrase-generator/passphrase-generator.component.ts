import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PASSPHRASE_GENERATOR_DEFINITION } from './passphrase-generator.definition';
import { generatePassphrases } from './passphrase-generator.logic';

@Component({
  selector: 'fx-feat-passphrase-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './passphrase-generator.component.html',
  styleUrl: './passphrase-generator.component.scss',
})
export class PassphraseGeneratorComponent {
  readonly definition = PASSPHRASE_GENERATOR_DEFINITION;

  readonly wordCount = signal(5);
  readonly separator = signal('-');
  readonly capitalize = signal(true);
  readonly includeNumber = signal(true);
  readonly count = signal(5);
  readonly nonce = signal(0);

  readonly batch = computed(() => {
    this.nonce();
    return generatePassphrases({
      wordCount: this.wordCount(),
      separator: this.separator(),
      capitalize: this.capitalize(),
      includeNumber: this.includeNumber(),
      count: this.count(),
    });
  });

  readonly allJoined = computed(() => this.batch().passphrases.join('\n'));

  regenerate(): void {
    this.nonce.update((v) => v + 1);
  }

  onWordCountInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.wordCount.set(Math.max(3, Math.min(12, Math.round(val))));
  }

  onCountInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.count.set(Math.max(1, Math.min(20, Math.round(val))));
  }

  onSeparatorChange(event: Event): void {
    this.separator.set((event.target as HTMLSelectElement).value);
  }
}
