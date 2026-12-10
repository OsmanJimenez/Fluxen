import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { EMBOSS_IMAGE_DEFINITION } from './emboss-image.definition';
import { applyEmboss } from './emboss-image.processor';

@Component({
  selector: 'fx-feat-emboss-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './emboss-image.component.html',
  styleUrl: './emboss-image.component.scss',
})
export class EmbossImageComponent {
  readonly definition = EMBOSS_IMAGE_DEFINITION;
  
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyEmboss(p, w, h);

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
