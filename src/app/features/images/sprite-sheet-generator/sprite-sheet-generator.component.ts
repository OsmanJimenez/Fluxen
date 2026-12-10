import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SPRITE_SHEET_GENERATOR_DEFINITION } from './sprite-sheet-generator.definition';
import {
  SpriteSheetOutput,
  buildSpriteZip,
  generateSpriteSheet,
} from './sprite-sheet-generator.logic';

@Component({
  selector: 'fx-feat-sprite-sheet-generator',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sprite-sheet-generator.component.html',
  styleUrl: './sprite-sheet-generator.component.scss',
})
export class SpriteSheetGeneratorComponent implements OnDestroy {
  readonly definition = SPRITE_SHEET_GENERATOR_DEFINITION;

  readonly files = signal<File[]>([]);
  readonly columns = signal(4);
  readonly paddingPx = signal(4);
  readonly output = signal<SpriteSheetOutput | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly activeTab = signal<'css' | 'json'>('css');
  readonly errorMessage = signal<string | null>(null);

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const added = Array.from(input.files ?? []);
    if (added.length > 0) this.files.set([...this.files(), ...added]);
    input.value = '';
  }

  async generate(): Promise<void> {
    this.errorMessage.set(null);
    try {
      const res = await generateSpriteSheet(this.files(), this.columns(), this.paddingPx());
      this.revokeUrl();
      this.previewUrl.set(URL.createObjectURL(res.pngBlob));
      this.output.set(res);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al generar el sprite sheet.');
    }
  }

  async downloadZip(): Promise<void> {
    const out = this.output();
    if (!out) return;
    const zip = await buildSpriteZip(out);
    triggerBlobDownload(zip, 'spritesheet-pack.zip');
  }

  clear(): void {
    this.revokeUrl();
    this.files.set([]);
    this.output.set(null);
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
