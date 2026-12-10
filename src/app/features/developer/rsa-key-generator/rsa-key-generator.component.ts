import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RSA_KEY_GENERATOR_DEFINITION } from './rsa-key-generator.definition';
import { createRsaKeys } from './rsa-key-generator.logic';
@Component({
  selector: 'fx-rsa-key-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './rsa-key-generator.component.html',
  styleUrl: './rsa-key-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RsaKeyGeneratorComponent {
  readonly def = RSA_KEY_GENERATOR_DEFINITION;
  readonly bits = signal<2048 | 3072 | 4096>(2048);
  readonly publicPem = signal('');
  readonly privatePem = signal('');
  readonly busy = signal(false);
  async generate() {
    this.busy.set(true);
    try { const k = await createRsaKeys(this.bits()); this.publicPem.set(k.publicPem); this.privatePem.set(k.privatePem); }
    finally { this.busy.set(false); }
  }
}
