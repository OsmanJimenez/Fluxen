import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { PHOTO_TO_SKETCH_DEFINITION } from './photo-to-sketch.definition';
import { applyPhotoToSketch } from './photo-to-sketch.processor';

@Component({
  selector: 'fx-feat-photo-to-sketch',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-to-sketch.component.html',
  styleUrl: './photo-to-sketch.component.scss',
})
export class PhotoToSketchComponent {
  readonly definition = PHOTO_TO_SKETCH_DEFINITION;
  
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyPhotoToSketch(p, w, h);

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
