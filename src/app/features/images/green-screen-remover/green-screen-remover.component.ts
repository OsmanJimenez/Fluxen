import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { GREEN_SCREEN_REMOVER_DEFINITION } from './green-screen-remover.definition';
import { removeGreenScreen } from './green-screen-remover.processor';

@Component({
  selector: 'fx-feat-green-screen-remover',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './green-screen-remover.component.html',
  styleUrl: './green-screen-remover.component.scss',
})
export class GreenScreenRemoverComponent {
  readonly definition = GREEN_SCREEN_REMOVER_DEFINITION;
  readonly tolerance = signal(45);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => removeGreenScreen(p, w, h, this.tolerance());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
