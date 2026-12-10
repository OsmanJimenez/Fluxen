import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PATH_CASE_DEFINITION } from './path-case.definition';
import { toPathCase } from './path-case.logic';
@Component({
  selector: 'fx-path-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './path-case.component.html',
  styleUrl: './path-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PathCaseComponent {
  readonly def = PATH_CASE_DEFINITION;
  readonly input = signal("user profile settings");
  readonly state = computed(() => {
    try { return { out: toPathCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
