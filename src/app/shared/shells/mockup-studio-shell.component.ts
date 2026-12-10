import { ChangeDetectionStrategy, Component, OnDestroy, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../infrastructure/images/canvas-io';
import { MockupFrameKind, renderMockupCanvas } from '../../infrastructure/images/mockup-canvas';

const BACKDROP_PRESETS: ReadonlyArray<{ label: string; start: string; end: string }> = [
  { label: 'Océano', start: '#0ea5e9', end: '#1e3a8a' },
  { label: 'Atardecer', start: '#f97316', end: '#db2777' },
  { label: 'Bosque', start: '#10b981', end: '#064e3b' },
  { label: 'Pizarra', start: '#334155', end: '#0f172a' },
  { label: 'Claro', start: '#f1f5f9', end: '#cbd5e1' },
];

@Component({
  selector: 'fx-mockup-studio-shell',
  standalone: true,
  imports: [FormsModule, AtralumeButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mockup-studio-shell.component.html',
  styleUrl: './mockup-studio-shell.component.scss',
})
export class MockupStudioShellComponent implements OnDestroy {
  readonly kind = input.required<MockupFrameKind>();
  readonly defaultTitle = input<string>('');
  readonly titleLabel = input<string>('Título / URL');
  readonly showTitleInput = input<boolean>(true);
  readonly showThemeToggle = input<boolean>(true);
  readonly defaultRadius = input<number>(14);
  readonly dropTitle = input<string>('Selecciona una captura de pantalla');
  readonly dropHint = input<string>('Genera el marco en alta resolución localmente en Canvas');

  readonly presets = BACKDROP_PRESETS;
  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);

  readonly titleText = signal('');
  readonly paddingPx = signal(64);
  readonly cornerRadiusPx = signal(14);
  readonly bgStart = signal('#0ea5e9');
  readonly bgEnd = signal('#1e3a8a');
  readonly darkChrome = signal(false);
  readonly format = signal<CanvasOutputFormat>('png');
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (!file) return;
    if (!this.titleText() && this.defaultTitle()) {
      this.titleText.set(this.defaultTitle());
    }
    this.cornerRadiusPx.set(this.defaultRadius());
    this.sourceFile.set(file);
    inputEl.value = '';
    await this.render();
  }

  async applyBackdrop(start: string, end: string): Promise<void> {
    this.bgStart.set(start);
    this.bgEnd.set(end);
    await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.errorMessage.set(null);
    try {
      const res = await renderMockupCanvas(file, {
        kind: this.kind(),
        titleText: this.titleText() || this.defaultTitle(),
        paddingPx: this.paddingPx(),
        bgStart: this.bgStart(),
        bgEnd: this.bgEnd(),
        darkChrome: this.darkChrome(),
        cornerRadiusPx: this.cornerRadiusPx(),
        format: this.format(),
      });
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.blob));
      this.outputBlob.set(res.blob);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al renderizar el mockup.');
    }
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, `${this.kind()}.${this.format()}`));
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.outputBlob.set(null);
  }

  ngOnDestroy(): void {
    this.revokeUrl();
  }

  private revokeUrl(): void {
    if (this.previewUrl()) {
      URL.revokeObjectURL(this.previewUrl()!);
      this.previewUrl.set(null);
    }
  }
}
