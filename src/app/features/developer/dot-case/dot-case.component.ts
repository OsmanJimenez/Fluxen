import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DOT_CASE_DEFINITION } from './dot-case.definition';
import { toDotCase } from './dot-case.logic';
@Component({
  selector: 'fx-dot-case',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './dot-case.component.html',
  styleUrl: './dot-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DotCaseComponent {
  readonly def = DOT_CASE_DEFINITION;
  readonly input = signal("helloWorld test");
  readonly state = computed(() => {
    try { return { out: toDotCase(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
