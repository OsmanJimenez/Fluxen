import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PASCAL_CASE_DEFINITION } from './pascal-case.definition';
import { toPascalCase } from './pascal-case.logic';
@Component({
  selector: 'fx-pascal-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './pascal-case.component.html',
  styleUrl: './pascal-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PascalCaseComponent {
  readonly def = PASCAL_CASE_DEFINITION;
  readonly input = signal("hello_world test");
  readonly state = computed(() => {
    try { return { out: toPascalCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
