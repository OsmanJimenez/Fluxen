import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PASSWORD_GENERATOR_DEFINITION } from './password-generator.definition';
import { generatePasswords } from './password-generator.logic';

@Component({
  selector: 'fx-feat-password-generator',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './password-generator.component.html',
  styleUrl: './password-generator.component.scss',
})
export class PasswordGeneratorComponent {
  readonly definition = PASSWORD_GENERATOR_DEFINITION;

  readonly length = signal(20);
  readonly count = signal(5);
  readonly uppercase = signal(true);
  readonly lowercase = signal(true);
  readonly digits = signal(true);
  readonly symbols = signal(true);
  readonly excludeAmbiguous = signal(false);
  readonly nonce = signal(0);

  readonly batch = computed(() => {
    this.nonce();
    try {
      return {
        data: generatePasswords({
          length: this.length(),
          count: this.count(),
          uppercase: this.uppercase(),
          lowercase: this.lowercase(),
          digits: this.digits(),
          symbols: this.symbols(),
          excludeAmbiguous: this.excludeAmbiguous(),
        }),
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Error al generar contraseñas.',
      };
    }
  });

  readonly allJoined = computed(() => this.batch().data?.passwords.join('\n') ?? '');

  regenerate(): void {
    this.nonce.update((v) => v + 1);
  }

  onLengthInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.length.set(Math.max(4, Math.min(128, Math.round(val))));
  }

  onCountInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.count.set(Math.max(1, Math.min(25, Math.round(val))));
  }
}
