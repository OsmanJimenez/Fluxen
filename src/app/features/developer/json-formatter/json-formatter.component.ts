import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { JsonIndentMode, processJson } from './json-formatter.logic';

const SAMPLE_JSON = `{
  "suite": "Fluxen",
  "architecture": "vertical-slice",
  "localOnly": true,
  "metrics": { "offline": true, "telemetry": false }
}`;

@Component({
  selector: 'fx-json-formatter',
  standalone: true,
  imports: [FormsModule, RouterLink, AtralumeButton, AtralumeBadge, AtralumeCopyButton, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-stack" style="gap: 0.35rem;">
        <a routerLink="/" class="fx-back"><atr-icon name="fx-arrow-left" /><span>Todas las herramientas</span></a>
        <div class="fx-row">
          <h1 style="margin:0;">Formateador y validador JSON</h1>
          <atr-badge [tone]="result().valid ? 'success' : 'error'" appearance="soft" size="small">
            {{ result().valid ? 'JSON válido' : 'Error de sintaxis' }}
          </atr-badge>
        </div>
        <p class="fx-muted">Formatea, minifica, ordena claves recursivamente e inspecciona profundidad y tamaño en tiempo real.</p>
      </header>

      <section class="fx-card fx-stack">
        <div class="fx-toolbar">
          <div class="fx-row">
            <select class="fx-select" [ngModel]="indent()" (ngModelChange)="indent.set($event)" aria-label="Indentación">
              <option value="2">2 espacios</option>
              <option value="4">4 espacios</option>
              <option value="tab">Tabuladores</option>
              <option value="minify">Minificado</option>
            </select>
            <label class="fx-check">
              <input type="checkbox" [ngModel]="sortKeys()" (ngModelChange)="sortKeys.set($event)" />
              <span>Ordenar claves A–Z</span>
            </label>
          </div>
          <div class="fx-row">
            <button type="button" atrButton appearance="outlined" size="small" (click)="input.set(sample)">Ejemplo</button>
            <button type="button" atrButton appearance="text" size="small" (click)="input.set('')">Limpiar</button>
            @if (result().valid && result().output) {
              <button type="button" atrCopyButton [text]="result().output">Copiar JSON</button>
              <button type="button" atrButton appearance="filled" size="small" (click)="download()">Descargar .json</button>
            }
          </div>
        </div>

        @if (result().error) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ result().error }}</div>
        }

        <div class="fx-panes">
          <div class="fx-pane">
            <div class="fx-pane__head"><span>Entrada JSON</span><span class="fx-mono fx-muted">{{ input().length }} chars</span></div>
            <textarea class="fx-area" [ngModel]="input()" (ngModelChange)="input.set($event)" placeholder="Pega tu JSON aquí..." aria-label="Entrada JSON"></textarea>
          </div>
          <div class="fx-pane">
            <div class="fx-pane__head">
              <span>Salida</span>
              <span class="fx-mono fx-muted">{{ result().keyCount }} claves · prof. {{ result().depth }} · {{ result().byteLength }} B</span>
            </div>
            <textarea class="fx-area fx-area--out" readonly [value]="result().output" aria-label="Salida JSON"></textarea>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: `
    .fx-back { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--fx-text-muted); text-decoration: none; font-size: 0.85rem; font-weight: 600; width: fit-content; }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.82rem; margin: 0; }
    .fx-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; }
    .fx-select { padding: 0.4rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-size: 0.85rem; }
    .fx-check { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.85rem; cursor: pointer; }
    .fx-panes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
    .fx-pane { display: flex; flex-direction: column; gap: 0.4rem; }
    .fx-pane__head { display: flex; justify-content: space-between; font-size: 0.83rem; font-weight: 600; }
    .fx-area { width: 100%; min-height: 320px; padding: 0.8rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-family: var(--fx-font-mono); font-size: 0.85rem; line-height: 1.5; resize: vertical; }
    .fx-area--out { background: var(--fx-bg-elevated); }
    @media (max-width: 860px) { .fx-panes { grid-template-columns: 1fr; } }
  `,
})
export class JsonFormatterComponent {
  readonly sample = SAMPLE_JSON;
  readonly input = signal(SAMPLE_JSON);
  readonly indent = signal<JsonIndentMode>('2');
  readonly sortKeys = signal(false);

  readonly result = computed(() =>
    processJson(this.input(), { indent: this.indent(), sortKeys: this.sortKeys() })
  );

  download(): void {
    const out = this.result().output;
    if (!out) return;
    triggerBlobDownload(new Blob([out], { type: 'application/json;charset=utf-8' }), 'formatted.json');
  }
}
