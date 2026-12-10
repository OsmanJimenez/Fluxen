import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { KEBAB_CASE_DEFINITION } from './kebab-case.definition';
import { toKebabCase } from './kebab-case.logic';
@Component({
  selector: 'fx-kebab-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './kebab-case.component.html',
  styleUrl: './kebab-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KebabCaseComponent {
  readonly def = KEBAB_CASE_DEFINITION;
  readonly input = signal("Hello World Example");
  readonly state = computed(() => {
    try { return { out: toKebabCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
