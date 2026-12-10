import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_PALETTE_DEFINITION } from './image-palette.definition';
import {
  PaletteColorToken,
  extractPaletteFromImageFile,
  formatImagePalette,
} from './image-palette.logic';

@Component({
  selector: 'fx-feat-image-palette',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-palette.component.html',
  styleUrl: './image-palette.component.scss',
})
export class ImagePaletteComponent implements OnDestroy {
  readonly definition = IMAGE_PALETTE_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly tokens = signal<PaletteColorToken[]>([]);
  readonly count = signal(6);
  readonly exportFormat = signal<'css' | 'tailwind' | 'json'>('css');
  readonly errorMessage = signal<string | null>(null);

  readonly exportedCode = computed(() =>
    formatImagePalette(this.tokens(), this.exportFormat()),
  );

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    input.value = '';
    await this.generate();
  }

  async generate(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.errorMessage.set(null);
    try {
      this.tokens.set(await extractPaletteFromImageFile(file, this.count()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar paleta.');
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.tokens.set([]);
    this.errorMessage.set(null);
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
