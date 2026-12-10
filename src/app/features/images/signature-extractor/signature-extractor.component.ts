import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { SIGNATURE_EXTRACTOR_DEFINITION } from './signature-extractor.definition';
import { extractSignatureInk } from './signature-extractor.processor';

@Component({
  selector: 'fx-feat-signature-extractor',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './signature-extractor.component.html',
  styleUrl: './signature-extractor.component.scss',
})
export class SignatureExtractorComponent {
  readonly definition = SIGNATURE_EXTRACTOR_DEFINITION;
  readonly threshold = signal(170);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => extractSignatureInk(p, w, h, this.threshold());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
