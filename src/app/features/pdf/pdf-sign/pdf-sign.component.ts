import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PDF_SIGN_DEFINITION } from './pdf-sign.definition';
import { placeSignatureOnPdf } from './pdf-sign.logic';

@Component({
  selector: 'fx-feat-pdf-sign',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pdf-sign.component.html',
  styleUrl: './pdf-sign.component.scss',
})
export class PdfSignComponent {
  readonly definition = PDF_SIGN_DEFINITION;
  readonly sigCanvas = viewChild<ElementRef<HTMLCanvasElement>>('sigCanvas');

  readonly sourceFile = signal<File | null>(null);
  readonly pageNumber = signal(1);
  readonly typedSignature = signal('');
  readonly posX = signal(360);
  readonly posY = signal(72);
  readonly hasDrawn = signal(false);
  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  private drawing = false;

  onFile(e: Event): void { const i = e.target as HTMLInputElement; if (i.files?.[0]) { this.sourceFile.set(i.files[0]); this.errorMessage.set(null); } i.value = ''; }
  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement).value); }
  onNum(t: { set(v: number): void }, e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) t.set(v); }

  startDraw(e: PointerEvent): void {
    const canvas = this.sigCanvas()?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    this.drawing = true;
    this.hasDrawn.set(true);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(((e.clientX - rect.left) / rect.width) * canvas.width, ((e.clientY - rect.top) / rect.height) * canvas.height);
  }

  moveDraw(e: PointerEvent): void {
    if (!this.drawing) return;
    const canvas = this.sigCanvas()?.nativeElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(((e.clientX - rect.left) / rect.width) * canvas.width, ((e.clientY - rect.top) / rect.height) * canvas.height);
    ctx.stroke();
  }

  endDraw(): void { this.drawing = false; }

  clearCanvas(): void {
    const canvas = this.sigCanvas()?.nativeElement;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.hasDrawn.set(false);
  }

  async run(): Promise<void> {
    const f = this.sourceFile();
    if (!f) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      let pngBytes: Uint8Array | undefined;
      const canvas = this.sigCanvas()?.nativeElement;
      if (this.hasDrawn() && canvas) {
        const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
        if (blob) pngBytes = new Uint8Array(await blob.arrayBuffer());
      }
      const { blob } = await placeSignatureOnPdf(f, {
        pageNumber: this.pageNumber(),
        pngBytes,
        typedSignature: this.typedSignature(),
        x: this.posX(),
        y: this.posY(),
        width: 160,
      });
      triggerBlobDownload(blob, `${f.name.replace(/\.pdf$/i, '')}-signed.pdf`);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al firmar el PDF.');
    } finally {
      this.busy.set(false);
    }
  }
}
