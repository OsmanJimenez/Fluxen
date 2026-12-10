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
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para simular percepción de daltonismo"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Tipo de visión</span><select class="fx-select" [ngModel]="mode()" (ngModelChange)="mode.set($event); bump()"><option value="deuteranopia">Deuteranopía</option><option value="protanopia">Protanopía</option><option value="tritanopia">Tritanopía</option><option value="achromatopsia">Acromatopsia</option></select></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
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
