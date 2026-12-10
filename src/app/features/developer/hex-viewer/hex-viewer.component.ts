import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HEX_VIEWER_DEFINITION } from './hex-viewer.definition';
import { formatHexDump } from './hex-viewer.logic';
@Component({
  selector: 'fx-hex-viewer',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './hex-viewer.component.html',
  styleUrl: './hex-viewer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HexViewerComponent {
  readonly def = HEX_VIEWER_DEFINITION;
  readonly dump = signal(formatHexDump(new TextEncoder().encode('Fluxen Hex Viewer 2026')));
  readonly fileInfo = signal('Muestra inicial (22 bytes)');
  async onFile(ev: Event) {
    const f = (ev.target as HTMLInputElement).files?.[0];
    if (!f) return;
    const buf = new Uint8Array(await f.slice(0, 4096).arrayBuffer());
    this.fileInfo.set(`${f.name} (${f.size} bytes, mostrando primeros ${buf.length} bytes)`);
    this.dump.set(formatHexDump(buf, 4096));
  }
}
