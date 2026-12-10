import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CONSTANT_CASE_DEFINITION } from './constant-case.definition';
import { toConstantCase } from './constant-case.logic';
@Component({
  selector: 'fx-constant-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './constant-case.component.html',
  styleUrl: './constant-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConstantCaseComponent {
  readonly def = CONSTANT_CASE_DEFINITION;
  readonly input = signal("hello world");
  readonly state = computed(() => {
    try { return { out: toConstantCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
