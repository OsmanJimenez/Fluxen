import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ENCRYPT_TEXT_DEFINITION } from './encrypt-text.definition';
import { encryptMessage } from './encrypt-text.logic';

@Component({
  selector: 'fx-feat-encrypt-text',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './encrypt-text.component.html',
  styleUrl: './encrypt-text.component.scss',
})
export class EncryptTextComponent {
  readonly definition = ENCRYPT_TEXT_DEFINITION;
  readonly plaintext = signal('Mensaje confidencial cifrado con AES-256-GCM.');
  readonly password = signal('');
  readonly output = signal('');
  readonly errorMessage = signal<string | null>(null);

  onText(e: Event): void { this.plaintext.set((e.target as HTMLTextAreaElement).value); }
  onPwd(e: Event): void { this.password.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    this.errorMessage.set(null);
    try { this.output.set(await encryptMessage(this.plaintext(), this.password())); }
    catch (err) { this.errorMessage.set(err instanceof Error ? err.message : 'Error al cifrar.'); }
  }
}
