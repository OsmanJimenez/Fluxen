import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { COLOR_EXTRACTOR_DEFINITION } from './color-extractor.definition';
import {
  ExtractedColor,
  extractColorsFromImageFile,
} from './color-extractor.logic';

@Component({
  selector: 'fx-feat-color-extractor',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './color-extractor.component.html',
  styleUrl: './color-extractor.component.scss',
})
export class ColorExtractorComponent implements OnDestroy {
  readonly definition = COLOR_EXTRACTOR_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly colorCount = signal(6);
  readonly colors = signal<ExtractedColor[]>([]);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    input.value = '';
    await this.extract();
  }

  async extract(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.errorMessage.set(null);
    try {
      this.colors.set(await extractColorsFromImageFile(file, this.colorCount()));
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'No se pudieron extraer colores.');
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
    this.colors.set([]);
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
