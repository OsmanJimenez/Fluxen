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
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una foto o escaneo de firma sobre papel claro"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Sensibilidad de tinta: <strong>{{ threshold() }}</strong></span><input type="range" min="60" max="235" step="5" [ngModel]="threshold()" (ngModelChange)="threshold.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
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
