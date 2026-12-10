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
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para extraer sus bordes"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <span class="fx-muted">Detección de contornos Laplaciana 3×3 en vivo.</span>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class EdgeDetectionComponent {
  readonly definition = EDGE_DETECTION_DEFINITION;
  
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyEdgeDetection(p, w, h);

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
