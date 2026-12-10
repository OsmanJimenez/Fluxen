import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { EDGE_DETECTION_DEFINITION } from './edge-detection.definition';
import { applyEdgeDetection } from './edge-detection.processor';

@Component({
  selector: 'fx-feat-edge-detection',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './edge-detection.component.html',
  styleUrl: './edge-detection.component.scss',
})
export class EdgeDetectionComponent {
  readonly definition = EDGE_DETECTION_DEFINITION;
  
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyEdgeDetection(p, w, h);

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
