import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { SHARPEN_IMAGE_DEFINITION } from './sharpen-image.definition';
import { applySharpen } from './sharpen-image.processor';

@Component({
  selector: 'fx-feat-sharpen-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sharpen-image.component.html',
  styleUrl: './sharpen-image.component.scss',
})
export class SharpenImageComponent {
  readonly definition = SHARPEN_IMAGE_DEFINITION;
  readonly strength = signal(1);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applySharpen(p, w, h, this.strength());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
