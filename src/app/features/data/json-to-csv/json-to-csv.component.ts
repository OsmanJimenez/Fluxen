import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JSON_TO_CSV_DEFINITION } from './json-to-csv.definition';
import { convertJsonArrayToCsv } from './json-to-csv.logic';

@Component({
  selector: 'fx-feat-json-to-csv',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-to-csv.component.html',
  styleUrl: './json-to-csv.component.scss',
})
export class JsonToCsvComponent {
  readonly definition = JSON_TO_CSV_DEFINITION;
  readonly raw = signal('[\n  { "id": 1, "nombre": "Ana", "rol": "Arquitecta" },\n  { "id": 2, "nombre": "Luis", "rol": "QA" }\n]');
  readonly state = computed(() => {
    try { return { output: convertJsonArrayToCsv(this.raw()), error: null }; }
    catch (err) { return { output: '', error: err instanceof Error ? err.message : 'JSON inválido.' }; }
  });
  onInput(e: Event): void { this.raw.set((e.target as HTMLTextAreaElement).value); }
  download(): void {
    if (this.state().output) triggerBlobDownload(new Blob([this.state().output], { type: 'text/csv;charset=utf-8' }), 'export.csv');
  }
}
