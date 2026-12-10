import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { REMOVE_BACKGROUND_DEFINITION } from './remove-background.definition';
import { removeSolidBackground } from './remove-background.processor';

@Component({
  selector: 'fx-feat-remove-background',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-background.component.html',
  styleUrl: './remove-background.component.scss',
})
export class RemoveBackgroundComponent {
  readonly definition = REMOVE_BACKGROUND_DEFINITION;
  readonly tolerance = signal(42);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => removeSolidBackground(p, w, h, this.tolerance());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
