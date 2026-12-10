import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { HUE_SHIFT_DEFINITION } from './hue-shift.definition';
import { applyHueShift } from './hue-shift.processor';

@Component({
  selector: 'fx-feat-hue-shift',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hue-shift.component.html',
  styleUrl: './hue-shift.component.scss',
})
export class HueShiftComponent {
  readonly definition = HUE_SHIFT_DEFINITION;
  readonly degrees = signal(90);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyHueShift(p, w, h, { degrees: this.degrees() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
