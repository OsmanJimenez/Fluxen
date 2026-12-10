import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SSH_KEY_GENERATOR_DEFINITION } from './ssh-key-generator.definition';
import { createAsymmetricKeyPair } from './ssh-key-generator.logic';
@Component({
  selector: 'fx-ssh-key-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './ssh-key-generator.component.html',
  styleUrl: './ssh-key-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SshKeyGeneratorComponent {
  readonly def = SSH_KEY_GENERATOR_DEFINITION;
  readonly curve = signal<'P-256' | 'P-384'>('P-256');
  readonly publicPem = signal('');
  readonly privatePem = signal('');
  readonly publicJwk = signal('');
  async generate() {
    const k = await createAsymmetricKeyPair(this.curve());
    this.publicPem.set(k.publicPem); this.privatePem.set(k.privatePem); this.publicJwk.set(k.publicJwk);
  }
}
