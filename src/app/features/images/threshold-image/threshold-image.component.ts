import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { THRESHOLD_IMAGE_DEFINITION } from './threshold-image.definition';
import { applyThreshold } from './threshold-image.processor';

@Component({
  selector: 'fx-feat-threshold-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para binarizar por umbral"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Umbral: <strong>{{ threshold() }}</strong></span><input type="range" min="0" max="255" [ngModel]="threshold()" (ngModelChange)="threshold.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class ThresholdImageComponent {
  readonly definition = THRESHOLD_IMAGE_DEFINITION;
  readonly threshold = signal(128);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyThreshold(p, w, h, { threshold: this.threshold() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
