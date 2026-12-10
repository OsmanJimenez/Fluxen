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
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una fotografía para convertir a boceto"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <span class="fx-muted">Trazo a lápiz invertido sobre fondo blanco.</span>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class PhotoToSketchComponent {
  readonly definition = PHOTO_TO_SKETCH_DEFINITION;
  
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyPhotoToSketch(p, w, h);

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
