import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { REMOVE_WHITE_BACKGROUND_DEFINITION } from './remove-white-background.definition';
import { removeWhiteBackground } from './remove-white-background.processor';

@Component({
  selector: 'fx-feat-remove-white-background',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-white-background.component.html',
  styleUrl: './remove-white-background.component.scss',
})
export class RemoveWhiteBackgroundComponent {
  readonly definition = REMOVE_WHITE_BACKGROUND_DEFINITION;
  readonly tolerance = signal(40);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => removeWhiteBackground(p, w, h, this.tolerance());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
