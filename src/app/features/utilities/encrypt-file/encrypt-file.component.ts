import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ENCRYPT_FILE_DEFINITION } from './encrypt-file.definition';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { encryptFilePayload } from './encrypt-file.logic';
@Component({
  selector: 'fx-encrypt-file',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './encrypt-file.component.html',
  styleUrl: './encrypt-file.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EncryptFileComponent {
  readonly def = ENCRYPT_FILE_DEFINITION;
  readonly file = signal<File | null>(null);
  readonly password = signal('');
  readonly status = signal('');
  readonly error = signal<string | null>(null);
  onFile(ev: Event) { this.file.set((ev.target as HTMLInputElement).files?.[0] ?? null); }
  async encrypt() {
    this.error.set(null); this.status.set('');
    const f = this.file();
    if (!f) { this.error.set('Selecciona un archivo.'); return; }
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const enc = await encryptFilePayload(bytes, this.password(), f.name, f.type || 'application/octet-stream');
      triggerBlobDownload(new Blob([enc as Uint8Array<ArrayBuffer>], { type: 'application/octet-stream' }), `${f.name}.enc`);
      this.status.set(`Archivo cifrado con AES-256-GCM (${enc.length} bytes).`);
    } catch (e) { this.error.set(e instanceof Error ? e.message : 'Error cifrando'); }
  }
}
