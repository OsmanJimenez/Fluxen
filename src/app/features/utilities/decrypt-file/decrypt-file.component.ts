import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DECRYPT_FILE_DEFINITION } from './decrypt-file.definition';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { decryptFilePayload } from './decrypt-file.logic';
@Component({
  selector: 'fx-decrypt-file',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './decrypt-file.component.html',
  styleUrl: './decrypt-file.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DecryptFileComponent {
  readonly def = DECRYPT_FILE_DEFINITION;
  readonly file = signal<File | null>(null);
  readonly password = signal('');
  readonly status = signal('');
  readonly error = signal<string | null>(null);
  onFile(ev: Event) { this.file.set((ev.target as HTMLInputElement).files?.[0] ?? null); }
  async decrypt() {
    this.error.set(null); this.status.set('');
    const f = this.file();
    if (!f) { this.error.set('Selecciona un archivo .enc.'); return; }
    try {
      const env = new Uint8Array(await f.arrayBuffer());
      const { bytes, meta } = await decryptFilePayload(env, this.password());
      triggerBlobDownload(new Blob([bytes as Uint8Array<ArrayBuffer>], { type: meta.type || 'application/octet-stream' }), meta.name);
      this.status.set(`Descifrado correctamente: ${meta.name} (${bytes.length} bytes).`);
    } catch (e) { this.error.set(e instanceof Error ? e.message : 'Error descifrando'); }
  }
}
