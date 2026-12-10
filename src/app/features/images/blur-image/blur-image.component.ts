import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { BLUR_IMAGE_DEFINITION } from './blur-image.definition';
import { applyBlurImage } from './blur-image.processor';

@Component({
  selector: 'fx-feat-blur-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para desenfocar"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl">
          <span>Radio de desenfoque: <strong>{{ radius() }} px</strong></span>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            [ngModel]="radius()"
            (ngModelChange)="setRadius(+$event)"
          />
        </label>
        <label class="fx-ctrl">
          <span>Pasadas (suavizado): <strong>{{ passes() }}</strong></span>
          <input
            type="range"
            min="1"
            max="3"
            step="1"
            [ngModel]="passes()"
            (ngModelChange)="setPasses(+$event)"
          />
        </label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      font-size: 0.84rem;
      min-width: 180px;
    }
  `,
})
export class BlurImageComponent {
  readonly definition = BLUR_IMAGE_DEFINITION;
  readonly radius = signal(4);
  readonly passes = signal(2);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (pixels, width, height) =>
    applyBlurImage(pixels, width, height, { radius: this.radius(), passes: this.passes() });

  setRadius(value: number): void {
    this.radius.set(value);
    this.revision.update((v) => v + 1);
  }

  setPasses(value: number): void {
    this.passes.set(value);
    this.revision.update((v) => v + 1);
  }
}
