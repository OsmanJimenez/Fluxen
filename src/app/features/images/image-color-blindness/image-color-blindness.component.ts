import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { IMAGE_COLOR_BLINDNESS_DEFINITION } from './image-color-blindness.definition';
import { applyColorBlindness } from './image-color-blindness.processor';

@Component({
  selector: 'fx-feat-image-color-blindness',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-color-blindness.component.html',
  styleUrl: './image-color-blindness.component.scss',
})
export class ImageColorBlindnessComponent {
  readonly definition = IMAGE_COLOR_BLINDNESS_DEFINITION;
  readonly mode = signal<'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia'>('deuteranopia');
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyColorBlindness(p, w, h, this.mode());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
