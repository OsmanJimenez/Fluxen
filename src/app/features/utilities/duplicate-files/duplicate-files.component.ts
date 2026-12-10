import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DUPLICATE_FILES_DEFINITION } from './duplicate-files.definition';
import { FileHashEntry, groupDuplicateEntries, hashBytesSha256 } from './duplicate-files.logic';
@Component({
  selector: 'fx-duplicate-files',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './duplicate-files.component.html',
  styleUrl: './duplicate-files.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DuplicateFilesComponent {
  readonly def = DUPLICATE_FILES_DEFINITION;
  readonly groups = signal<ReturnType<typeof groupDuplicateEntries>>([]);
  readonly scanned = signal(0);
  async onFiles(ev: Event) {
    const files = Array.from((ev.target as HTMLInputElement).files ?? []);
    const entries: FileHashEntry[] = [];
    for (const f of files) {
      const hash = await hashBytesSha256(new Uint8Array(await f.arrayBuffer()));
      entries.push({ name: f.name, size: f.size, hash });
    }
    this.scanned.set(entries.length);
    this.groups.set(groupDuplicateEntries(entries));
  }
}
