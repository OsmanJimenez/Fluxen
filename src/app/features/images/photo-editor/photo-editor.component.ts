import { ChangeDetectionStrategy, Component, OnDestroy, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { replaceExtension, triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PHOTO_EDITOR_DEFINITION } from './photo-editor.definition';
import {
  DEFAULT_PHOTO_EDIT,
  PhotoEditState,
  buildPhotoFilterString,
  exportEditedPhoto,
} from './photo-editor.logic';

@Component({
  selector: 'fx-feat-photo-editor',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-editor.component.html',
  styleUrl: './photo-editor.component.scss',
})
export class PhotoEditorComponent implements OnDestroy {
  readonly definition = PHOTO_EDITOR_DEFINITION;

  readonly sourceFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly state = signal<PhotoEditState>({ ...DEFAULT_PHOTO_EDIT });
  readonly format = signal<CanvasOutputFormat>('jpg');
  readonly busy = signal(false);

  readonly filterCss = computed(() => buildPhotoFilterString(this.state()));
  readonly transformCss = computed(() => {
    const s = this.state();
    return `rotate(${s.rotateDeg}deg) scale(${s.flipH ? -1 : 1}, ${s.flipV ? -1 : 1})`;
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.revokeUrl();
    this.sourceFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
    this.state.set({ ...DEFAULT_PHOTO_EDIT });
    input.value = '';
  }

  patch<K extends keyof PhotoEditState>(key: K, val: PhotoEditState[K]): void {
    this.state.set({ ...this.state(), [key]: val });
  }

  rotateRight(): void {
    const next = (((this.state().rotateDeg + 90) % 360) as 0 | 90 | 180 | 270);
    this.patch('rotateDeg', next);
  }

  reset(): void {
    this.state.set({ ...DEFAULT_PHOTO_EDIT });
  }

  async download(): Promise<void> {
    const file = this.sourceFile();
    if (!file) return;
    this.busy.set(true);
    try {
      const blob = await exportEditedPhoto(file, this.state(), this.format());
      triggerBlobDownload(blob, replaceExtension(file.name, `edited.${this.format()}`));
    } finally {
      this.busy.set(false);
    }
  }

  clear(): void {
    this.revokeUrl();
    this.sourceFile.set(null);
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
