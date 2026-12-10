import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REMOVE_EXTRA_SPACES_DEFINITION } from './remove-extra-spaces.definition';
import { collapseExtraSpaces } from './remove-extra-spaces.logic';

@Component({
  selector: 'fx-feat-remove-extra-spaces',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-extra-spaces.component.html',
  styleUrl: './remove-extra-spaces.component.scss',
})
export class RemoveExtraSpacesComponent {
  readonly definition = REMOVE_EXTRA_SPACES_DEFINITION;
  readonly input = signal("Hola    mundo   con    muchos     espacios.\n   Otra   línea   aquí.  ");
  readonly output = computed(() => collapseExtraSpaces(this.input()));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
