import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { PIXEL_ART_MAKER_DEFINITION } from './pixel-art-maker.definition';
import { applyPixelArt } from './pixel-art-maker.processor';

@Component({
  selector: 'fx-feat-pixel-art-maker',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para transformar en Pixel Art"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Píxel: <strong>{{ pixelSize() }} px</strong></span><input type="range" min="2" max="32" step="2" [ngModel]="pixelSize()" (ngModelChange)="pixelSize.set(+$event); bump()" /></label><label class="fx-ctrl"><span>Paleta: <strong>{{ levels() }}</strong></span><input type="range" min="2" max="12" [ngModel]="levels()" (ngModelChange)="levels.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class PixelArtMakerComponent {
  readonly definition = PIXEL_ART_MAKER_DEFINITION;
  readonly pixelSize = signal(10);
  readonly levels = signal(6);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyPixelArt(p, w, h, this.pixelSize(), this.levels());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
