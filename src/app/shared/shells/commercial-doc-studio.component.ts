import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import {
  buildPrintableCommercialHtml,
  calculateCommercialTotals,
  CommercialDocLine,
  CommercialDocPayload,
  formatMoney,
  printCommercialDocument,
} from '../../infrastructure/documents/commercial-doc-renderer';
import { triggerBlobDownload } from '../../infrastructure/files/file-download';

@Component({
  selector: 'fx-commercial-doc-studio',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './commercial-doc-studio.component.html',
  styleUrl: './commercial-doc-studio.component.scss',
})
export class CommercialDocStudioComponent {
  readonly initialPayload = input.required<CommercialDocPayload>();
  readonly fileSlug = input<string>('document');

  readonly docNumber = signal('');
  readonly issueDate = signal('');
  readonly secondaryDate = signal('');
  readonly extraMetaValue = signal('');
  readonly fromName = signal('');
  readonly fromDetails = signal('');
  readonly toName = signal('');
  readonly toDetails = signal('');
  readonly currency = signal('USD');
  readonly discountPercent = signal(0);
  readonly taxPercent = signal(0);
  readonly notes = signal('');
  readonly lines = signal<CommercialDocLine[]>([]);

  private hydrated = false;

  constructor() {
    effect(() => {
      const init = this.initialPayload();
      if (!this.hydrated && init) {
        this.hydrated = true;
        this.docNumber.set(init.docNumber);
        this.issueDate.set(init.issueDate);
        this.secondaryDate.set(init.secondaryDate ?? '');
        this.extraMetaValue.set(init.extraMetaValue ?? '');
        this.fromName.set(init.fromName);
        this.fromDetails.set(init.fromDetails);
        this.toName.set(init.toName);
        this.toDetails.set(init.toDetails);
        this.currency.set(init.currency);
        this.discountPercent.set(init.discountPercent);
        this.taxPercent.set(init.taxPercent);
        this.notes.set(init.notes);
        this.lines.set(init.lines.map((l) => ({ ...l })));
      }
    });
  }

  readonly currentPayload = computed<CommercialDocPayload>(() => {
    const base = this.initialPayload();
    return {
      ...base,
      docNumber: this.docNumber(),
      issueDate: this.issueDate(),
      secondaryDate: this.secondaryDate(),
      extraMetaValue: this.extraMetaValue(),
      fromName: this.fromName(),
      fromDetails: this.fromDetails(),
      toName: this.toName(),
      toDetails: this.toDetails(),
      currency: this.currency(),
      discountPercent: this.discountPercent(),
      taxPercent: this.taxPercent(),
      notes: this.notes(),
      lines: this.lines(),
    };
  });

  readonly totals = computed(() => calculateCommercialTotals(this.currentPayload()));
  readonly printableHtml = computed(() => buildPrintableCommercialHtml(this.currentPayload()));
  readonly jsonExport = computed(() =>
    JSON.stringify({ ...this.currentPayload(), totals: this.totals() }, null, 2),
  );

  formatCurrency(amount: number): string {
    return formatMoney(amount, this.currency());
  }

  addLine(): void {
    const kind = this.initialPayload().kind;
    this.lines.update((prev) => [
      ...prev,
      {
        description: '',
        secondary: kind === 'expense-report' ? 'General' : '',
        quantity: 1,
        unitPrice: 0,
        shippedQuantity: 1,
      },
    ]);
  }

  removeLine(index: number): void {
    this.lines.update((prev) => prev.filter((_, i) => i !== index));
  }

  updateLineText(index: number, field: 'description' | 'secondary', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.lines.update((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  }

  updateLineNum(
    index: number,
    field: 'quantity' | 'unitPrice' | 'shippedQuantity',
    event: Event,
  ): void {
    const val = Number((event.target as HTMLInputElement).value);
    const safe = Number.isFinite(val) ? Math.max(0, val) : 0;
    this.lines.update((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: safe } : item)),
    );
  }

  onStr(target: { set(v: string): void }, event: Event): void {
    target.set((event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value);
  }

  onNum(target: { set(v: number): void }, event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) target.set(Math.max(0, Math.min(100, val)));
  }

  printPdf(): void {
    printCommercialDocument(this.printableHtml());
  }

  downloadHtml(): void {
    const blob = new Blob([this.printableHtml()], { type: 'text/html;charset=utf-8' });
    triggerBlobDownload(blob, `${this.fileSlug()}-${this.docNumber() || 'draft'}.html`);
  }

  downloadJson(): void {
    const blob = new Blob([this.jsonExport()], { type: 'application/json;charset=utf-8' });
    triggerBlobDownload(blob, `${this.fileSlug()}-${this.docNumber() || 'draft'}.json`);
  }
}
