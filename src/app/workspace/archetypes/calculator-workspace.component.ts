import { ChangeDetectionStrategy, Component, OnChanges, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { ToolDefinition } from '../../core/models/tool.model';
import {
  CalculatorField,
  CalculatorResult,
  getCalculatorSchema,
  runCalculatorOperation,
} from '../../engines/utilities/calculator.engine';

@Component({
  selector: 'fx-calculator-workspace',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeCopyButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-calc-grid">
      <section class="fx-card fx-stack">
        <h2>Parámetros</h2>
        @for (field of schema(); track field.key) {
          <div class="fx-field">
            <label [for]="'calc-' + field.key">{{ field.label }}</label>
            @if (field.type === 'select' && field.options) {
              <select
                [id]="'calc-' + field.key"
                class="fx-input"
                [ngModel]="values()[field.key]"
                (ngModelChange)="updateValue(field.key, $event)"
              >
                @for (opt of field.options; track opt.value) {
                  <option [value]="opt.value">{{ opt.label }}</option>
                }
              </select>
            } @else {
              <input
                [id]="'calc-' + field.key"
                class="fx-input"
                [type]="field.type"
                [attr.min]="field.min"
                [attr.max]="field.max"
                [attr.step]="field.step ?? 'any'"
                [ngModel]="values()[field.key]"
                (ngModelChange)="updateValue(field.key, field.type === 'number' ? +$event : $event)"
              />
            }
          </div>
        }
      </section>

      <section class="fx-card fx-stack">
        @if (errorMessage()) {
          <div class="fx-alert fx-alert--danger" role="alert">{{ errorMessage() }}</div>
        } @else if (result(); as res) {
          <div class="fx-calc-hero">
            <span class="fx-muted">{{ res.primaryLabel }}</span>
            <div class="fx-calc-value">{{ res.primaryValue }}</div>
            @if (res.formula) {
              <atr-badge tone="neutral" appearance="outlined" size="small">
                Fórmula: {{ res.formula }}
              </atr-badge>
            }
            <div style="margin-top: 0.4rem;">
              <button type="button" atrCopyButton [text]="copySummary()">Copiar resultado</button>
            </div>
          </div>

          @if (res.breakdown.length > 0) {
            <div class="fx-breakdown">
              @for (item of res.breakdown; track item.label) {
                <div class="fx-breakdown__row">
                  <span class="fx-muted">{{ item.label }}</span>
                  <strong class="fx-mono">{{ item.value }}</strong>
                </div>
              }
            </div>
          }

          @if (res.tableHeaders && res.tableRows?.length) {
            <div class="fx-table-wrap">
              <table class="fx-table">
                <thead>
                  <tr>
                    @for (h of res.tableHeaders; track h) {
                      <th>{{ h }}</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (row of res.tableRows; track $index) {
                    <tr>
                      @for (cell of row; track $index) {
                        <td class="fx-mono">{{ cell }}</td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }

          @if (res.disclaimer) {
            <p class="fx-disclaimer">{{ res.disclaimer }}</p>
          }
        }
      </section>
    </div>
  `,
  styles: `
    .fx-calc-grid {
      display: grid;
      grid-template-columns: minmax(260px, 380px) minmax(0, 1fr);
      gap: 1.15rem;
      align-items: start;
    }
    .fx-field {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      label { font-size: 0.84rem; font-weight: 600; color: var(--fx-text-muted); }
    }
    .fx-input {
      padding: 0.55rem 0.75rem;
      border-radius: var(--fx-radius-sm);
      border: 1px solid var(--fx-border);
      background: var(--fx-bg-subtle);
      color: var(--fx-text);
      font-size: 0.92rem;
    }
    .fx-calc-hero {
      padding: 1.1rem;
      border-radius: var(--fx-radius-md);
      background: var(--fx-accent-soft);
      border: 1px solid var(--fx-border);
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      align-items: flex-start;
    }
    .fx-calc-value {
      font-size: clamp(1.5rem, 3vw, 2.2rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--fx-accent);
      word-break: break-word;
    }
    .fx-breakdown {
      display: grid;
      gap: 0.45rem;
    }
    .fx-breakdown__row {
      display: flex;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.5rem 0.65rem;
      border-radius: var(--fx-radius-sm);
      background: var(--fx-bg-subtle);
      font-size: 0.88rem;
    }
    .fx-table-wrap { overflow-x: auto; }
    .fx-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.83rem;
      th, td { text-align: left; padding: 0.45rem 0.6rem; border-bottom: 1px solid var(--fx-border); }
      th { background: var(--fx-bg-subtle); color: var(--fx-text-muted); }
    }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.82rem; }
    .fx-disclaimer { margin: 0; font-size: 0.78rem; color: var(--fx-text-muted); }
    @media (max-width: 820px) { .fx-calc-grid { grid-template-columns: 1fr; } }
  `,
})
export class CalculatorWorkspaceComponent implements OnChanges {
  readonly tool = input.required<ToolDefinition>();

  readonly schema = signal<readonly CalculatorField[]>([]);
  readonly values = signal<Record<string, unknown>>({});
  readonly result = signal<CalculatorResult | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly copySummary = computed(() => {
    const r = this.result();
    if (!r) return '';
    return [`${r.primaryLabel}: ${r.primaryValue}`, ...r.breakdown.map((b) => `${b.label}: ${b.value}`)].join('\n');
  });

  ngOnChanges(): void {
    const fields = getCalculatorSchema(this.tool().operationId);
    this.schema.set(fields);
    const init: Record<string, unknown> = {};
    for (const f of fields) init[f.key] = f.defaultValue;
    this.values.set(init);
    this.recompute();
  }

  updateValue(key: string, val: unknown): void {
    this.values.update((curr) => ({ ...curr, [key]: val }));
    this.recompute();
  }

  private recompute(): void {
    this.errorMessage.set(null);
    try {
      this.result.set(runCalculatorOperation(this.tool().operationId, this.values()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error de cálculo.');
    }
  }
}
