import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { SEPIA_FILTER_DEFINITION } from './sepia-filter.definition';
import { applySepia } from './sepia-filter.processor';

@Component({
  selector: 'fx-feat-sepia-filter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sepia-filter.component.html',
  styleUrl: './sepia-filter.component.scss',
})
export class SepiaFilterComponent {
  readonly definition = SEPIA_FILTER_DEFINITION;
  readonly intensity = signal(100);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applySepia(p, w, h, { intensity: this.intensity() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
