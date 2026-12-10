import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SNAKE_CASE_DEFINITION } from './snake-case.definition';
import { toSnakeCase } from './snake-case.logic';
@Component({
  selector: 'fx-snake-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './snake-case.component.html',
  styleUrl: './snake-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnakeCaseComponent {
  readonly def = SNAKE_CASE_DEFINITION;
  readonly input = signal("HelloWorld API");
  readonly state = computed(() => {
    try { return { out: toSnakeCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
