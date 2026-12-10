import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { DUOTONE_GENERATOR_DEFINITION } from './duotone-generator.definition';
import { applyDuotone } from './duotone-generator.processor';

@Component({
  selector: 'fx-feat-duotone-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fx-feature-page-shell [definition]="definition">
      <fx-image-filter-studio
        emptyTitle="Selecciona una imagen para aplicar efecto duotono"
        [transform]="transformFn"
        [revision]="revision()"
      >
        <label class="fx-ctrl"><span>Sombras</span><input type="color" [ngModel]="darkColor()" (ngModelChange)="darkColor.set($event); bump()" /></label><label class="fx-ctrl"><span>Luces</span><input type="color" [ngModel]="lightColor()" (ngModelChange)="lightColor.set($event); bump()" /></label>
      </fx-image-filter-studio>
    </fx-feature-page-shell>
  `,
  styles: `
    .fx-ctrl { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.84rem; min-width: 170px; }
    .fx-select { padding: 0.35rem 0.6rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; }
  `,
})
export class DuotoneGeneratorComponent {
  readonly definition = DUOTONE_GENERATOR_DEFINITION;
  readonly darkColor = signal('#1e1b4b');
  readonly lightColor = signal('#38bdf8');
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyDuotone(p, w, h, { darkColor: this.darkColor(), lightColor: this.lightColor() });

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
