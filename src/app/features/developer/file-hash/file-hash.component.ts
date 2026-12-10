import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FILE_HASH_DEFINITION } from './file-hash.definition';
import { computeAllFileHashes } from './file-hash.logic';
@Component({
  selector: 'fx-file-hash',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './file-hash.component.html',
  styleUrl: './file-hash.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileHashComponent {
  readonly def = FILE_HASH_DEFINITION;
  readonly hashes = signal<{ sha1: string; sha256: string; sha384: string; sha512: string } | null>(null);
  readonly expected = signal('');
  async onFile(ev: Event) {
    const f = (ev.target as HTMLInputElement).files?.[0];
    if (!f) return;
    this.hashes.set(await computeAllFileHashes(new Uint8Array(await f.arrayBuffer())));
  }
}
