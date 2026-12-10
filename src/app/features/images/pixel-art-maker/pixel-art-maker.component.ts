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
  templateUrl: './pixel-art-maker.component.html',
  styleUrl: './pixel-art-maker.component.scss',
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
