import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CAMEL_CASE_DEFINITION } from './camel-case.definition';
import { toCamelCase } from './camel-case.logic';
@Component({
  selector: 'fx-camel-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './camel-case.component.html',
  styleUrl: './camel-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CamelCaseComponent {
  readonly def = CAMEL_CASE_DEFINITION;
  readonly input = signal("hello world_example");
  readonly state = computed(() => {
    try { return { out: toCamelCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
