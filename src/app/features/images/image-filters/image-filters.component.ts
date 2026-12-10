import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_FILTERS_DEFINITION } from './image-filters.definition';
import {
  FILM_LOOK_PRESETS,
  FilmLookId,
  renderFilmLookImage,
} from './image-filters.logic';

@Component({
  selector: 'fx-feat-image-filters',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-filters.component.html',
  styleUrl: './image-filters.component.scss',
})
export class ImageFiltersComponent implements OnDestroy {
  readonly definition = IMAGE_FILTERS_DEFINITION;
  readonly presets = FILM_LOOK_PRESETS;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly outputBlob = signal<Blob | null>(null);
  readonly selectedLook = signal<FilmLookId>('noir');
  readonly intensity = signal(1);
  readonly format = signal<CanvasOutputFormat>('jpg');

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceFile.set(file);
    input.value = '';
    await this.render();
  }

  async selectLook(look: FilmLookId): Promise<void> {
    this.selectedLook.set(look);
    await this.render();
  }

  async render(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    const blob = await renderFilmLookImage(file, this.selectedLook(), this.intensity(), this.format());
    this.revokeUrl();
    this.previewUrl.set(URL.createObjectURL(blob));
    this.outputBlob.set(blob);
  }

  download(): void {
    const blob = this.outputBlob();
    const file = this.sourceFile();
    if (!blob || !file) return;
    triggerBlobDownload(blob, replaceExtension(file.name, `${this.selectedLook()}.${this.format()}`));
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
