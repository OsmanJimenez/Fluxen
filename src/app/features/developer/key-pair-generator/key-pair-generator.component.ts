import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { KEY_PAIR_GENERATOR_DEFINITION } from './key-pair-generator.definition';
import { createAsymmetricKeyPair } from './key-pair-generator.logic';
@Component({
  selector: 'fx-key-pair-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './key-pair-generator.component.html',
  styleUrl: './key-pair-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyPairGeneratorComponent {
  readonly def = KEY_PAIR_GENERATOR_DEFINITION;
  readonly curve = signal<'P-256' | 'P-384'>('P-256');
  readonly publicPem = signal('');
  readonly privatePem = signal('');
  readonly publicJwk = signal('');
  async generate() {
    const k = await createAsymmetricKeyPair(this.curve());
    this.publicPem.set(k.publicPem); this.privatePem.set(k.privatePem); this.publicJwk.set(k.publicJwk);
  }
}
