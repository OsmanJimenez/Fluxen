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
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen con fondo verde chroma"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Tolerancia Chroma verde: <strong>{{ tolerance() }}</strong></span><input type="range" min="10" max="150" step="5" [ngModel]="tolerance()" (ngModelChange)="tolerance.set(+$event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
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
