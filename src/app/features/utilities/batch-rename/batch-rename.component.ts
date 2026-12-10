import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BATCH_RENAME_DEFINITION } from './batch-rename.definition';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { computeRenamedNames } from './batch-rename.logic';
@Component({
  selector: 'fx-batch-rename',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './batch-rename.component.html',
  styleUrl: './batch-rename.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchRenameComponent {
  readonly def = BATCH_RENAME_DEFINITION;
  readonly files = signal<File[]>([]);
  readonly prefix = signal('img_{n}_');
  readonly suffix = signal('');
  readonly find = signal(' ');
  readonly replace = signal('-');
  readonly startIndex = signal(1);
  readonly padDigits = signal(3);
  readonly lowercase = signal(true);
  readonly preview = computed(() => computeRenamedNames(this.files().map((f) => f.name), { prefix: this.prefix(), suffix: this.suffix(), find: this.find(), replace: this.replace(), startIndex: this.startIndex(), padDigits: this.padDigits(), lowercase: this.lowercase() }));
  onFiles(ev: Event) { this.files.set(Array.from((ev.target as HTMLInputElement).files ?? [])); }
  async downloadZip() {
    const list = this.files();
    const map = this.preview();
    if (!list.length) return;
    const zip = await createZipBlob(list.map((f, i) => ({ name: map[i].renamed, blob: f })));
    triggerBlobDownload(zip, 'renamed-files.zip');
  }
}
