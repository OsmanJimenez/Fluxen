import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { IMAGE_PIXELATE_DEFINITION } from './image-pixelate.definition';
import { applyPixelate } from './image-pixelate.processor';

@Component({
  selector: 'fx-feat-image-pixelate',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para pixelar"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Tamaño bloque: <strong>{{ blockSize() }} px</strong></span><input type="range" min="2" max="48" step="2" [ngModel]="blockSize()" (ngModelChange)="blockSize.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class ImagePixelateComponent {
  readonly definition = IMAGE_PIXELATE_DEFINITION;
  readonly blockSize = signal(12);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyPixelate(p, w, h, this.blockSize());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
