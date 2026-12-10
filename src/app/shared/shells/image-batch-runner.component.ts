import { ChangeDetectionStrategy, Component, OnDestroy, input, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { createZipBlob } from '../../infrastructure/archives/zip-builder';
import { triggerBlobDownload } from '../../infrastructure/files/file-download';

export interface BatchImageItemResult {
  readonly outputName: string;
  readonly blob: Blob;
  readonly width: number;
  readonly height: number;
  readonly originalBytes: number;
  readonly outputBytes: number;
}

export type BatchImageProcessorFn = (file: File) => Promise<BatchImageItemResult>;

interface ProcessedEntry {
  readonly id: string;
  readonly sourceName: string;
  readonly outputName: string;
  readonly blob: Blob;
  readonly previewUrl: string;
  readonly width: number;
  readonly height: number;
  readonly originalBytes: number;
  readonly outputBytes: number;
}

@Component({
  selector: 'fx-image-batch-runner',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-batch-runner.component.html',
  styleUrl: './image-batch-runner.component.scss',
})
export class ImageBatchRunnerComponent implements OnDestroy {
  readonly accept = input<string>('image/*');
  readonly dropTitle = input<string>('Arrastra o selecciona una o varias imágenes');
  readonly dropHint = input<string>('Procesamiento 100 % local en tu navegador');
  readonly actionLabel = input<string>('Procesar imágenes');
  readonly zipFileName = input<string>('fluxen-images.zip');
  readonly processor = input.required<BatchImageProcessorFn>();

  readonly queuedFiles = signal<File[]>([]);
  readonly results = signal<ProcessedEntry[]>([]);
  readonly busy = signal(false);
  readonly progressText = signal('');
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const files = Array.from(inputEl.files ?? []);
    if (files.length === 0) return;
    this.queuedFiles.set([...this.queuedFiles(), ...files]);
    this.errorMessage.set(null);
    inputEl.value = '';
  }

  removeQueued(index: number): void {
    this.queuedFiles.set(this.queuedFiles().filter((_, i) => i !== index));
  }

  async runBatch(): Promise<void> {
    const files = this.queuedFiles();
    if (files.length === 0) return;
    this.busy.set(true);
    this.errorMessage.set(null);
    this.clearResults();

    const next: ProcessedEntry[] = [];
    const fn = this.processor();
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        this.progressText.set(`Procesando ${i + 1} de ${files.length}: ${file.name}`);
        const res = await fn(file);
        next.push({
          id: `${i}-${res.outputName}`,
          sourceName: file.name,
          outputName: res.outputName,
          blob: res.blob,
          previewUrl: URL.createObjectURL(res.blob),
          width: res.width,
          height: res.height,
          originalBytes: res.originalBytes,
          outputBytes: res.outputBytes,
        });
      }
      this.results.set(next);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al procesar el lote.');
    } finally {
      this.busy.set(false);
      this.progressText.set('');
    }
  }

  downloadSingle(item: ProcessedEntry): void {
    triggerBlobDownload(item.blob, item.outputName);
  }

  async downloadAllZip(): Promise<void> {
    const items = this.results();
    if (items.length === 0) return;
    if (items.length === 1) {
      this.downloadSingle(items[0]);
      return;
    }
    const zip = await createZipBlob(items.map((item) => ({ name: item.outputName, blob: item.blob })));
    triggerBlobDownload(zip, this.zipFileName());
  }

  clearAll(): void {
    this.queuedFiles.set([]);
    this.clearResults();
    this.errorMessage.set(null);
  }

  formatKb(bytes: number): string {
    return bytes >= 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${bytes} B`;
  }

  ngOnDestroy(): void {
    this.clearResults();
  }

  private clearResults(): void {
    for (const r of this.results()) {
      URL.revokeObjectURL(r.previewUrl);
    }
    this.results.set([]);
  }
}
