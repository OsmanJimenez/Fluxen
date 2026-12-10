import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ImageFilterStudioComponent, PixelTransformFn } from '../../../shared/shells/image-filter-studio.component';
import { FILM_GRAIN_DEFINITION } from './film-grain.definition';
import { applyFilmGrain } from './film-grain.processor';

@Component({
  selector: 'fx-feat-film-grain',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, ImageFilterStudioComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './film-grain.component.html',
  styleUrl: './film-grain.component.scss',
})
export class FilmGrainComponent {
  readonly definition = FILM_GRAIN_DEFINITION;
  readonly amount = signal(32);
  readonly revision = signal(0);

  readonly transformFn: PixelTransformFn = (p, w, h) => applyFilmGrain(p, w, h, this.amount());

  bump(): void {
    this.revision.update((v) => v + 1);
  }
}
