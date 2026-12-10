import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FILE_SIZE_ANALYZER_DEFINITION } from './file-size-analyzer.definition';
import { analyzeFileSizes } from './file-size-analyzer.logic';
@Component({
  selector: 'fx-file-size-analyzer',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './file-size-analyzer.component.html',
  styleUrl: './file-size-analyzer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileSizeAnalyzerComponent {
  readonly def = FILE_SIZE_ANALYZER_DEFINITION;
  readonly report = signal<ReturnType<typeof analyzeFileSizes>>({ totalBytes: 0, count: 0, items: [] });
  onFiles(ev: Event) {
    const files = Array.from((ev.target as HTMLInputElement).files ?? []);
    this.report.set(analyzeFileSizes(files.map((f) => ({ name: f.name, size: f.size }))));
  }
}
