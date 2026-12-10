import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { IMAGE_REDACT_DEFINITION } from './image-redact.definition';
import { applyImageRedaction } from './image-redact.processor';

@Component({
  selector: 'fx-feat-image-redact',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para aplicar censura irreversible"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Bloque de censura: <strong>{{ blockSize() }} px</strong></span><input type="range" min="8" max="64" step="4" [ngModel]="blockSize()" (ngModelChange)="blockSize.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class ImageRedactComponent {
  readonly definition = IMAGE_REDACT_DEFINITION;
  readonly blockSize = signal(20);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyImageRedaction(p, w, h, this.blockSize());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
