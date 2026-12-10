import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { ToolDefinition } from '../../core/models/tool.model';
import { BusinessLineItem, generateBusinessDocumentPdf } from '../../engines/business/business-doc.engine';

@Component({
  selector: 'fx-business-doc-workspace',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-biz-grid">
      <section class="fx-card fx-stack">
        <div class="fx-row" style="justify-content: space-between;">
          <h2>Datos del documento</h2>
          <atr-badge tone="warning" appearance="soft" size="small">Comercial / No fiscal</atr-badge>
        </div>

        <div class="fx-two-col">
          <label class="fx-field">
            <span>Número</span>
            <input class="fx-input" [ngModel]="docNumber()" (ngModelChange)="docNumber.set($event)" />
          </label>
          <label class="fx-field">
            <span>Fecha</span>
            <input class="fx-input" type="date" [ngModel]="issueDate()" (ngModelChange)="issueDate.set($event)" />
          </label>
          <label class="fx-field">
            <span>Emisor</span>
            <input class="fx-input" [ngModel]="issuerName()" (ngModelChange)="issuerName.set($event)" />
          </label>
          <label class="fx-field">
            <span>Cliente</span>
            <input class="fx-input" [ngModel]="clientName()" (ngModelChange)="clientName.set($event)" />
          </label>
          <label class="fx-field">
            <span>Moneda</span>
            <select class="fx-input" [ngModel]="currency()" (ngModelChange)="currency.set($event)">
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="COP">COP ($)</option>
              <option value="MXN">MXN ($)</option>
            </select>
          </label>
          <label class="fx-field">
            <span>Impuesto (%)</span>
            <input class="fx-input" type="number" min="0" max="50" [ngModel]="taxPercent()" (ngModelChange)="taxPercent.set(+$event)" />
          </label>
        </div>

        <h3>Conceptos</h3>
        @for (item of items(); track $index) {
          <div class="fx-item-row">
            <input class="fx-input fx-grow" [ngModel]="item.description" (ngModelChange)="updateItem($index, 'description', $event)" placeholder="Descripción" />
            <input class="fx-input fx-num" type="number" min="1" [ngModel]="item.quantity" (ngModelChange)="updateItem($index, 'quantity', +$event)" />
            <input class="fx-input fx-num" type="number" min="0" step="0.01" [ngModel]="item.unitPrice" (ngModelChange)="updateItem($index, 'unitPrice', +$event)" />
            <button type="button" atrButton appearance="text" size="small" (click)="removeItem($index)">✕</button>
          </div>
        }

        <div class="fx-row">
          <button type="button" atrButton appearance="outlined" size="small" (click)="addItem()">+ Añadir concepto</button>
          <button type="button" atrButton appearance="filled" [disabled]="exporting()" (click)="exportPdf()">
            {{ exporting() ? 'Generando PDF...' : 'Descargar PDF' }}
          </button>
        </div>
      </section>

      <section class="fx-card fx-paper">
        <div class="fx-paper__head">
          <div>
            <h2 style="margin:0;">{{ tool().name }}</h2>
            <small class="fx-muted">N.º {{ docNumber() }} · {{ issueDate() }}</small>
          </div>
          <div class="fx-mono"><strong>{{ currency() }} {{ total().toFixed(2) }}</strong></div>
        </div>
        <div class="fx-two-col" style="margin: 1rem 0;">
          <div><small class="fx-muted">DE</small><div><strong>{{ issuerName() }}</strong></div></div>
          <div><small class="fx-muted">PARA</small><div><strong>{{ clientName() }}</strong></div></div>
        </div>
        <table class="fx-table">
          <thead><tr><th>Descripción</th><th>Cant.</th><th>Unit.</th><th>Total</th></tr></thead>
          <tbody>
            @for (item of items(); track $index) {
              <tr>
                <td>{{ item.description }}</td>
                <td class="fx-mono">{{ item.quantity }}</td>
                <td class="fx-mono">{{ item.unitPrice.toFixed(2) }}</td>
                <td class="fx-mono">{{ (item.quantity * item.unitPrice).toFixed(2) }}</td>
              </tr>
            }
          </tbody>
        </table>
        <div class="fx-totals">
          <div>Subtotal: <strong>{{ currency() }} {{ subtotal().toFixed(2) }}</strong></div>
          <div>Impuesto ({{ taxPercent() }}%): <strong>{{ currency() }} {{ taxAmount().toFixed(2) }}</strong></div>
          <div class="fx-totals__grand">Total: <strong>{{ currency() }} {{ total().toFixed(2) }}</strong></div>
        </div>
      </section>
    </div>
  `,
  styles: `
    .fx-biz-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.15rem; align-items: start; }
    .fx-two-col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem; }
    .fx-field { display: flex; flex-direction: column; gap: 0.25rem; span { font-size: 0.8rem; font-weight: 600; color: var(--fx-text-muted); } }
    .fx-input { padding: 0.45rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-size: 0.86rem; }
    .fx-item-row { display: flex; gap: 0.45rem; align-items: center; }
    .fx-grow { flex: 1 1 160px; }
    .fx-num { width: 82px; }
    .fx-paper__head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--fx-border); padding-bottom: 0.75rem; }
    .fx-table { width: 100%; border-collapse: collapse; font-size: 0.84rem; th, td { text-align: left; padding: 0.45rem; border-bottom: 1px solid var(--fx-border); } }
    .fx-totals { margin-top: 1rem; display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem; font-size: 0.88rem; }
    .fx-totals__grand { font-size: 1.08rem; color: var(--fx-accent); margin-top: 0.25rem; }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.8rem; }
    @media (max-width: 900px) { .fx-biz-grid { grid-template-columns: 1fr; } }
  `,
})
export class BusinessDocWorkspaceComponent {
  readonly tool = input.required<ToolDefinition>();

  readonly docNumber = signal('2026-001');
  readonly issueDate = signal(new Date().toISOString().slice(0, 10));
  readonly issuerName = signal('Fluxen Studio');
  readonly clientName = signal('Cliente Ejemplo S.A.');
  readonly currency = signal('USD');
  readonly taxPercent = signal(19);
  readonly exporting = signal(false);

  readonly items = signal<readonly BusinessLineItem[]>([
    { description: 'Desarrollo e ingeniería de software', quantity: 10, unitPrice: 95 },
    { description: 'Auditoría UX y accesibilidad WCAG 2.2', quantity: 4, unitPrice: 110 },
  ]);

  readonly subtotal = computed(() => this.items().reduce((s, i) => s + i.quantity * i.unitPrice, 0));
  readonly taxAmount = computed(() => (this.subtotal() * Math.max(0, this.taxPercent())) / 100);
  readonly total = computed(() => this.subtotal() + this.taxAmount());

  addItem(): void {
    this.items.update((list) => [...list, { description: 'Nuevo concepto', quantity: 1, unitPrice: 50 }]);
  }

  removeItem(index: number): void {
    this.items.update((list) => (list.length > 1 ? list.filter((_, i) => i !== index) : list));
  }

  updateItem(index: number, field: keyof BusinessLineItem, value: string | number): void {
    this.items.update((list) =>
      list.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  async exportPdf(): Promise<void> {
    this.exporting.set(true);
    try {
      const bytes = await generateBusinessDocumentPdf({
        docType: this.tool().operationId,
        docNumber: this.docNumber(),
        issueDate: this.issueDate(),
        currency: this.currency(),
        issuerName: this.issuerName(),
        issuerDetails: '',
        clientName: this.clientName(),
        clientDetails: '',
        taxPercent: this.taxPercent(),
        discountPercent: 0,
        notes: 'Gracias por su confianza.',
        items: this.items(),
      });
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.tool().id}-${this.docNumber()}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } finally {
      this.exporting.set(false);
    }
  }
}
