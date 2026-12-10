import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_EFFECTS_DEFINITION } from './image-effects.definition';
import {
  ARTISTIC_EFFECTS,
  ArtisticEffectId,
  renderArtisticEffect,
} from './image-effects.logic';

@Component({
  selector: 'fx-feat-image-effects',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-effects.component.html',
  styleUrl: './image-effects.component.scss',
})
export class ImageEffectsComponent implements OnDestroy {
  readonly definition = IMAGE_EFFECTS_DEFINITION;
  readonly effects = ARTISTIC_EFFECTS;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly effect = signal<ArtisticEffectId>('duotone');
  readonly strength = signal(0.65);
  readonly format = signal<CanvasOutputFormat>('png');

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceFile.set(file);
    input.value = '';
    await this.render();
  }

  async selectEffect(next: ArtisticEffectId): Promise<void> {
    this.effect.set(next);
    await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    const blob = await renderArtisticEffect(file, this.effect(), this.strength(), this.format());
    this.revokeUrl();
    this.previewUrl.set(URL.createObjectURL(blob));
    this.outputBlob.set(blob);
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, `${this.effect()}.${this.format()}`));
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
