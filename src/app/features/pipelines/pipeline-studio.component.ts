import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import {
  PIPELINE_OPERATIONS,
  PipelineRunResult,
  PipelineStepDef,
  executeTextPipeline,
} from '../../core/processing/pipeline.engine';

@Component({
  selector: 'fx-pipeline-studio',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-row" style="justify-content: space-between;">
        <div class="fx-stack" style="gap: 0.25rem;">
          <h1>Flujos combinables (Pipelines)</h1>
          <p class="fx-muted">
            Encadena múltiples operaciones compatibles localmente sin descargas intermedias, inspecciona cada paso y exporta tu flujo en JSON.
          </p>
        </div>
        <div class="fx-row">
          <button type="button" atrButton appearance="outlined" size="small" (click)="loadPreset('text')">Plantilla Texto</button>
          <button type="button" atrButton appearance="outlined" size="small" (click)="loadPreset('csv')">Plantilla CSV→SQL</button>
          <button type="button" atrButton appearance="outlined" size="small" (click)="loadPreset('json')">Plantilla JSON→TS</button>
        </div>
      </header>

      <div class="fx-pipe-grid">
        <section class="fx-card fx-stack">
          <h2>1. Entrada inicial</h2>
          <textarea
            class="fx-code-area"
            [ngModel]="inputText()"
            (ngModelChange)="inputText.set($event)"
            placeholder="Pega aquí el contenido inicial..."
          ></textarea>

          <div class="fx-row" style="justify-content: space-between;">
            <h2>2. Pasos del flujo ({{ steps().length }})</h2>
            <div class="fx-row">
              <select class="fx-select" [ngModel]="selectedOpId()" (ngModelChange)="selectedOpId.set($event)" aria-label="Operación a añadir">
                @for (op of availableOps; track op.operationId) {
                  <option [value]="op.operationId">{{ op.label }} ({{ op.accepts }} → {{ op.produces }})</option>
                }
              </select>
              <button type="button" atrButton appearance="outlined" size="small" (click)="addStep()">+ Añadir paso</button>
            </div>
          </div>

          <div class="fx-steps-list">
            @for (step of steps(); track step.id; let idx = $index) {
              <div class="fx-step-row">
                <atr-badge tone="primary" appearance="soft" size="small">#{{ idx + 1 }}</atr-badge>
                <div class="fx-step-info">
                  <strong>{{ step.label }}</strong>
                  <small class="fx-muted fx-mono">{{ step.accepts }} → {{ step.produces }}</small>
                </div>
                <div class="fx-row">
                  <button type="button" atrButton appearance="text" size="small" [disabled]="idx === 0" (click)="moveStep(idx, -1)">↑</button>
                  <button type="button" atrButton appearance="text" size="small" [disabled]="idx === steps().length - 1" (click)="moveStep(idx, 1)">↓</button>
                  <button type="button" atrButton appearance="text" size="small" (click)="removeStep(idx)">✕</button>
                </div>
              </div>
            }
          </div>

          <div class="fx-row">
            <button type="button" atrButton appearance="filled" [disabled]="steps().length === 0" (click)="run()">
              Ejecutar flujo completo
            </button>
            <button type="button" atrButton appearance="outlined" size="small" (click)="exportJson()">
              Exportar definición JSON
            </button>
          </div>
        </section>

        <section class="fx-card fx-stack">
          <div class="fx-row" style="justify-content: space-between;">
            <h2>3. Resultado y trazabilidad</h2>
            @if (result()?.finalOutput) {
              <button type="button" atrCopyButton [text]="result()!.finalOutput">Copiar salida final</button>
            }
          </div>

          @if (result(); as res) {
            <div class="fx-traces">
              @for (tr of res.traces; track tr.stepId) {
                <div class="fx-trace-item">
                  <div class="fx-row" style="justify-content: space-between;">
                    <strong>{{ tr.label }}</strong>
                    <atr-badge [tone]="tr.status === 'ok' ? 'success' : 'error'" appearance="soft" size="small">
                      {{ tr.status === 'ok' ? tr.durationMs + ' ms' : 'Error' }}
                    </atr-badge>
                  </div>
                  @if (tr.error) {
                    <div class="fx-alert fx-alert--danger">{{ tr.error }}</div>
                  }
                </div>
              }
            </div>
            <textarea class="fx-code-area fx-code-area--out" readonly [value]="res.finalOutput"></textarea>
          } @else {
            <p class="fx-muted">Presiona «Ejecutar flujo completo» para ver el resultado paso a paso.</p>
          }
        </section>
      </div>
    </div>
  `,
  styles: `
    h1 { margin: 0; font-size: clamp(1.3rem, 2.3vw, 1.7rem); }
    h2 { margin: 0; font-size: 0.98rem; }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; margin: 0; }
    .fx-pipe-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.15rem; align-items: start; }
    .fx-code-area {
      width: 100%; min-height: 170px; padding: 0.75rem; border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text);
      font-family: var(--fx-font-mono); font-size: 0.84rem; resize: vertical;
    }
    .fx-code-area--out { min-height: 260px; background: var(--fx-bg-elevated); }
    .fx-select { padding: 0.42rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-size: 0.84rem; }
    .fx-steps-list, .fx-traces { display: flex; flex-direction: column; gap: 0.5rem; }
    .fx-step-row, .fx-trace-item {
      display: flex; align-items: center; justify-content: space-between; gap: 0.65rem;
      padding: 0.55rem 0.7rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle);
    }
    .fx-trace-item { flex-direction: column; align-items: stretch; }
    .fx-step-info { flex: 1; display: flex; flex-direction: column; }
    @media (max-width: 900px) { .fx-pipe-grid { grid-template-columns: 1fr; } }
  `,
})
export class PipelineStudioComponent {
  readonly availableOps = PIPELINE_OPERATIONS;
  readonly selectedOpId = signal(PIPELINE_OPERATIONS[0].operationId);

  readonly inputText = signal('  manzana \npera\n\nmanzana\nnaranja  ');
  readonly steps = signal<readonly PipelineStepDef[]>([
    { id: 's1', ...PIPELINE_OPERATIONS[0] },
    { id: 's2', ...PIPELINE_OPERATIONS[1] },
    { id: 's3', ...PIPELINE_OPERATIONS[2] },
    { id: 's4', ...PIPELINE_OPERATIONS[3] },
  ]);
  readonly result = signal<PipelineRunResult | null>(null);
  readonly stepCount = computed(() => this.steps().length);

  constructor() {
    this.run();
  }

  addStep(): void {
    const op = this.availableOps.find((o) => o.operationId === this.selectedOpId());
    if (!op) return;
    this.steps.update((list) => [...list, { id: `step-${Date.now()}-${Math.random()}`, ...op }]);
  }

  removeStep(index: number): void {
    this.steps.update((list) => list.filter((_, i) => i !== index));
  }

  moveStep(index: number, delta: number): void {
    this.steps.update((list) => {
      const next = [...list];
      const target = index + delta;
      if (target < 0 || target >= next.length) return list;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  loadPreset(kind: 'text' | 'csv' | 'json'): void {
    const byId = (id: string) => this.availableOps.find((o) => o.operationId === id)!;
    if (kind === 'csv') {
      this.inputText.set('nombre,ciudad\nSofía,Bogotá\nMateo,\nSofía,Bogotá');
      this.steps.set([
        { id: 'c1', ...byId('csv-cleaner') },
        { id: 'c2', ...byId('csv-duplicates') },
        { id: 'c3', ...byId('csv-to-sql') },
      ]);
    } else if (kind === 'json') {
      this.inputText.set('{"z":1,"a":"Fluxen","activo":true}');
      this.steps.set([
        { id: 'j1', ...byId('json-sort-keys') },
        { id: 'j2', ...byId('json-to-typescript') },
      ]);
    } else {
      this.inputText.set('  manzana \npera\n\nmanzana\nnaranja  ');
      this.steps.set([
        { id: 't1', ...byId('trim-whitespace') },
        { id: 't2', ...byId('remove-empty-lines') },
        { id: 't3', ...byId('remove-duplicate-lines') },
        { id: 't4', ...byId('sort-lines') },
      ]);
    }
    this.run();
  }

  run(): void {
    this.result.set(executeTextPipeline(this.inputText(), this.steps()));
  }

  exportJson(): void {
    const payload = JSON.stringify({ version: '1.0', steps: this.steps() }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fluxen-pipeline.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
