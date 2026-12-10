import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DECRYPT_TEXT_DEFINITION } from './decrypt-text.definition';
import { decryptMessage } from './decrypt-text.logic';

@Component({
  selector: 'fx-feat-decrypt-text',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './decrypt-text.component.html',
  styleUrl: './decrypt-text.component.scss',
})
export class DecryptTextComponent {
  readonly definition = DECRYPT_TEXT_DEFINITION;
  readonly payload = signal('');
  readonly password = signal('');
  readonly output = signal('');
  readonly errorMessage = signal<string | null>(null);

  onPayload(e: Event): void { this.payload.set((e.target as HTMLTextAreaElement).value); }
  onPwd(e: Event): void { this.password.set((e.target as HTMLInputElement).value); }

  async run(): Promise<void> {
    this.errorMessage.set(null);
    try { this.output.set(await decryptMessage(this.payload(), this.password())); }
    catch (err) { this.output.set(''); this.errorMessage.set(err instanceof Error ? err.message : 'Error al descifrar.'); }
  }
}
