import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { GAMMA_CORRECTION_DEFINITION } from './gamma-correction.definition';
import { applyGamma } from './gamma-correction.processor';

@Component({
  selector: 'fx-feat-gamma-correction',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para ajustar la curva gamma"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Gamma (γ): <strong>{{ gamma() }}</strong></span><input type="range" min="0.2" max="3" step="0.1" [ngModel]="gamma()" (ngModelChange)="gamma.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class GammaCorrectionComponent {
  readonly definition = GAMMA_CORRECTION_DEFINITION;
  readonly gamma = signal(1.4);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyGamma(p, w, h, { gamma: this.gamma() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
