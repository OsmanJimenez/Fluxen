import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import Papa from 'papaparse';
import { JsonPreviewData, TabularPreviewData } from '../../core/preview/preview.model';
import { extractXlsxSheets, ParsedXlsxSheet } from '../../engines/data/ooxml-csv.engine';

const MAX_PREVIEW_ROWS = 40;
const MAX_JSON_CHARS = 30000;

@Component({
  selector: 'fx-data-preview',
  standalone: true,
  imports: [AtralumeBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-data-prev">
      <div class="fx-row" style="justify-content: space-between;">
        <strong>Previsualización de datos</strong>
        @if (tabular(); as tab) {
          <div class="fx-row">
            <atr-badge tone="info" appearance="soft" size="small">
              {{ tab.totalRows }} filas · {{ tab.headers.length }} columnas
            </atr-badge>
            @if (tab.truncated) {
              <atr-badge tone="warning" appearance="soft" size="small">
                Muestra parcial (primeras {{ tab.rows.length }} filas)
              </atr-badge>
            }
          </div>
        }
        @if (jsonData(); as js) {
          <div class="fx-row">
            <atr-badge [tone]="js.isValid ? 'success' : 'error'" appearance="soft" size="small">
              {{ js.isValid ? 'JSON válido (' + js.topLevelType + ')' : 'JSON con error de sintaxis' }}
            </atr-badge>
            @if (js.truncated) {
              <atr-badge tone="warning" appearance="soft" size="small">Vista parcial</atr-badge>
            }
          </div>
        }
      </div>

      @if (sheets().length > 1) {
        <div class="fx-sheet-tabs" role="tablist" aria-label="Hojas del libro Excel">
          @for (sheet of sheets(); track sheet.name) {
            <button
              type="button"
              role="tab"
              class="fx-sheet-pill"
              [class.is-active]="activeSheetName() === sheet.name"
              [attr.aria-selected]="activeSheetName() === sheet.name"
              (click)="selectSheet(sheet)"
            >
              {{ sheet.name }} ({{ sheet.rows.length }})
            </button>
          }
        </div>
      }

      @if (error()) {
        <div class="fx-alert fx-alert--danger">{{ error() }}</div>
      }

      @if (tabular(); as tab) {
        <div class="fx-table-scroll">
          <table class="fx-data-table">
            <thead>
              <tr>
                <th class="fx-row-num">#</th>
                @for (h of tab.headers; track $index) {
                  <th>{{ h || ('Col ' + ($index + 1)) }}</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of tab.rows; track $index; let rIdx = $index) {
                <tr>
                  <td class="fx-row-num fx-mono">{{ rIdx + 1 }}</td>
                  @for (h of tab.headers; track $index; let cIdx = $index) {
                    <td>{{ row[cIdx] ?? '' }}</td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      @if (jsonData(); as js) {
        @if (js.errorMessage) {
          <div class="fx-alert fx-alert--danger">{{ js.errorMessage }}</div>
        }
        <pre class="fx-json-pre fx-mono">{{ js.formatted }}</pre>
      }
    </div>
  `,
  styles: `
    .fx-data-prev {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }

    .fx-sheet-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .fx-sheet-pill {
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text-muted);
      border-radius: 999px;
      padding: 0.3rem 0.7rem;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;

      &.is-active {
        background: var(--fx-accent);
        color: var(--fx-accent-contrast);
        border-color: var(--fx-accent);
      }
    }

    .fx-table-scroll {
      overflow: auto;
      max-height: 360px;
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
    }

    .fx-data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.8rem;

      th,
      td {
        text-align: left;
        padding: 0.45rem 0.65rem;
        border-bottom: 1px solid var(--fx-border);
        border-right: 1px solid var(--fx-border);
        white-space: nowrap;
        max-width: 240px;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      th {
        position: sticky;
        top: 0;
        background: var(--fx-bg-subtle);
        font-weight: 700;
      }
    }

    .fx-row-num {
      color: var(--fx-text-subtle);
      background: var(--fx-bg-subtle);
      width: 40px;
    }

    .fx-json-pre {
      margin: 0;
      padding: 0.85rem;
      border-radius: var(--fx-radius-md);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      font-size: 0.78rem;
      max-height: 340px;
      overflow: auto;
      white-space: pre-wrap;
      word-break: break-word;
    }
  `,
})
export class DataPreviewComponent {
  readonly files = input<readonly File[]>([]);
  readonly dataKind = input<'csv' | 'json' | 'xlsx'>('csv');

  readonly selectedSheetChange = output<string>();

  readonly sheets = signal<readonly ParsedXlsxSheet[]>([]);
  readonly activeSheetName = signal<string>('');
  readonly tabular = signal<TabularPreviewData | null>(null);
  readonly jsonData = signal<JsonPreviewData | null>(null);
  readonly error = signal<string | null>(null);

  constructor() {
    effect(() => {
      const f = this.files()[0];
      const kind = this.dataKind();
      void this.loadFile(f, kind);
    });
  }

  selectSheet(sheet: ParsedXlsxSheet): void {
    this.activeSheetName.set(sheet.name);
    this.selectedSheetChange.emit(sheet.name);
    this.applyRows(sheet.rows, this.sheets().map((s) => s.name), sheet.name);
  }

  private async loadFile(file: File | undefined, kind: 'csv' | 'json' | 'xlsx'): Promise<void> {
    this.error.set(null);
    this.tabular.set(null);
    this.jsonData.set(null);
    this.sheets.set([]);
    this.activeSheetName.set('');

    if (!file) return;

    try {
      if (kind === 'csv') {
        const text = await file.text();
        const parsed = Papa.parse<string[]>(text, { skipEmptyLines: true });
        this.applyRows(parsed.data);
      } else if (kind === 'xlsx') {
        const loadedSheets = await extractXlsxSheets(file);
        this.sheets.set(loadedSheets);
        if (loadedSheets.length > 0) {
          this.selectSheet(loadedSheets[0]);
        } else {
          this.error.set('No se encontraron hojas legibles en el archivo XLSX.');
        }
      } else if (kind === 'json') {
        const raw = await file.text();
        try {
          const parsed = JSON.parse(raw);
          const pretty = JSON.stringify(parsed, null, 2);
          const truncated = pretty.length > MAX_JSON_CHARS;
          const isArray = Array.isArray(parsed);
          this.jsonData.set({
            kind: truncated ? 'partial' : 'full',
            formatted: truncated ? `${pretty.slice(0, MAX_JSON_CHARS)}\n... (truncado)` : pretty,
            isValid: true,
            topLevelType: isArray ? `Arreglo (${parsed.length} elementos)` : typeof parsed,
            itemCount: isArray ? parsed.length : undefined,
            truncated,
          });
        } catch (err) {
          this.jsonData.set({
            kind: 'partial',
            formatted: raw.slice(0, 4000),
            isValid: false,
            errorMessage: err instanceof Error ? err.message : 'JSON inválido',
            topLevelType: 'Inválido',
            truncated: raw.length > 4000,
          });
        }
      }
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : 'No se pudo previsualizar el archivo.');
    }
  }

  private applyRows(
    allRows: readonly (readonly string[])[],
    sheetNames?: readonly string[],
    activeSheet?: string
  ): void {
    if (allRows.length === 0) {
      this.tabular.set({
        kind: 'full',
        headers: [],
        rows: [],
        totalRows: 0,
        sheetNames,
        activeSheet,
        truncated: false,
      });
      return;
    }

    const headers = allRows[0].map((v) => String(v ?? ''));
    const dataRows = allRows.slice(1);
    const truncated = dataRows.length > MAX_PREVIEW_ROWS;
    this.tabular.set({
      kind: truncated ? 'partial' : 'full',
      headers,
      rows: dataRows.slice(0, MAX_PREVIEW_ROWS),
      totalRows: dataRows.length,
      sheetNames,
      activeSheet,
      truncated,
    });
  }
}
