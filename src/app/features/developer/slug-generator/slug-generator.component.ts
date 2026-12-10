import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SLUG_GENERATOR_DEFINITION } from './slug-generator.definition';
import { generateUrlSlug } from './slug-generator.logic';
@Component({
  selector: 'fx-slug-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './slug-generator.component.html',
  styleUrl: './slug-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlugGeneratorComponent {
  readonly def = SLUG_GENERATOR_DEFINITION;
  readonly input = signal("Guía Rápida: Angular 22!");
  readonly state = computed(() => {
    try { return { out: generateUrlSlug(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
