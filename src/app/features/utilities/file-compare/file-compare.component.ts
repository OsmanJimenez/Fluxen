import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FILE_COMPARE_DEFINITION } from './file-compare.definition';
import { compareBinaryBuffers } from './file-compare.logic';
@Component({
  selector: 'fx-file-compare',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './file-compare.component.html',
  styleUrl: './file-compare.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileCompareComponent {
  readonly def = FILE_COMPARE_DEFINITION;
  private bufA: Uint8Array | null = null;
  private bufB: Uint8Array | null = null;
  readonly result = signal<ReturnType<typeof compareBinaryBuffers> | null>(null);
  async onFile(slot: 'a' | 'b', ev: Event) {
    const f = (ev.target as HTMLInputElement).files?.[0];
    if (!f) return;
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (slot === 'a') this.bufA = bytes; else this.bufB = bytes;
    if (this.bufA && this.bufB) this.result.set(compareBinaryBuffers(this.bufA, this.bufB));
  }
}
