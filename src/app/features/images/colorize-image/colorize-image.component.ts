import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { COLORIZE_IMAGE_DEFINITION } from './colorize-image.definition';
import { applyColorize } from './colorize-image.processor';

@Component({
  selector: 'fx-feat-colorize-image',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './colorize-image.component.html',
  styleUrl: './colorize-image.component.scss',
})
export class ColorizeImageComponent {
  readonly definition = COLORIZE_IMAGE_DEFINITION;
  readonly tintColor = signal('#2563eb');
  readonly intensity = signal(65);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyColorize(p, w, h, { tintColor: this.tintColor(), intensity: this.intensity() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
