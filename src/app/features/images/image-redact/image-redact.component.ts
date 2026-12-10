import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { IMAGE_REDACT_DEFINITION } from './image-redact.definition';
import { applyImageRedaction } from './image-redact.processor';

@Component({
  selector: 'fx-feat-image-redact',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-redact.component.html',
  styleUrl: './image-redact.component.scss',
})
export class ImageRedactComponent {
  readonly definition = IMAGE_REDACT_DEFINITION;
  readonly blockSize = signal(20);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyImageRedaction(p, w, h, this.blockSize());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
