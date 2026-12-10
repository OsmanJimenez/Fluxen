import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSV_CHART_DEFINITION } from './csv-chart.definition';
import { buildChartSvg, CsvChartType, extractChartSeries } from './csv-chart.logic';

@Component({
  selector: 'fx-feat-csv-chart',
  standalone: true,
  imports: [AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './csv-chart.component.html',
  styleUrl: './csv-chart.component.scss',
})
export class CsvChartComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly definition = CSV_CHART_DEFINITION;
  readonly rawCsv = signal('mes,ventas\nEne,120\nFeb,185\nMar,160\nAbr,240\nMay,310');
  readonly labelCol = signal(0);
  readonly valueCol = signal(1);
  readonly chartType = signal<CsvChartType>('bar');

  readonly headers = computed(() => parseCsvTable(this.rawCsv()).headers);
  readonly svgMarkup = computed(() =>
    buildChartSvg(extractChartSeries(this.rawCsv(), this.labelCol(), this.valueCol()), this.chartType()),
  );
  readonly safeSvg = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.svgMarkup()));

  onInput(e: Event): void { this.rawCsv.set((e.target as HTMLTextAreaElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { t.set(Number((e.target as HTMLSelectElement).value)); }
  downloadSvg(): void {
    triggerBlobDownload(new Blob([this.svgMarkup()], { type: 'image/svg+xml' }), 'csv-chart.svg');
  }
}
