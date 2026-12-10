import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FILE_INSPECT_DEFINITION } from './file-inspect.definition';
import { inspectFileHeader } from './file-inspect.logic';
@Component({
  selector: 'fx-file-inspect',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './file-inspect.component.html',
  styleUrl: './file-inspect.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileInspectComponent {
  readonly def = FILE_INSPECT_DEFINITION;
  readonly info = signal<(ReturnType<typeof inspectFileHeader> & { name: string; size: number }) | null>(null);
  async onFile(ev: Event) {
    const f = (ev.target as HTMLInputElement).files?.[0];
    if (!f) return;
    const head = new Uint8Array(await f.slice(0, 64).arrayBuffer());
    this.info.set({ ...inspectFileHeader(head, f.type), name: f.name, size: f.size });
  }
}
