import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GITIGNORE_GENERATOR_DEFINITION } from './gitignore-generator.definition';
import { combineGitignores, GITIGNORE_TEMPLATES } from './gitignore-generator.logic';
@Component({
  selector: 'fx-gitignore-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './gitignore-generator.component.html',
  styleUrl: './gitignore-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GitignoreGeneratorComponent {
  readonly def = GITIGNORE_GENERATOR_DEFINITION;
  readonly keys = Object.keys(GITIGNORE_TEMPLATES);
  readonly selected = signal<string[]>(['node', 'angular', 'ide']);
  readonly output = computed(() => combineGitignores(this.selected()));
  toggle(k: string) {
    this.selected.update((arr) => arr.includes(k) ? arr.filter((x) => x !== k) : [...arr, k]);
  }
}
