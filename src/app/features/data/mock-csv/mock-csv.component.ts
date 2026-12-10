import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MOCK_CSV_DEFINITION } from './mock-csv.definition';
import { generateMockCsv } from './mock-csv.logic';

@Component({
  selector: 'fx-feat-mock-csv',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mock-csv.component.html',
  styleUrl: './mock-csv.component.scss',
})
export class MockCsvComponent {
  readonly definition = MOCK_CSV_DEFINITION;
  readonly rows = signal(15);
  readonly nonce = signal(0);
  readonly csvOutput = computed(() => { this.nonce(); return generateMockCsv(this.rows()); });

  onRows(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.rows.set(Math.max(1, Math.min(500, Math.round(v)))); }
  regenerate(): void { this.nonce.update((v) => v + 1); }
  download(): void { triggerBlobDownload(new Blob([this.csvOutput()], { type: 'text/csv;charset=utf-8' }), 'mock-dataset.csv'); }
}
