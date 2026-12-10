import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ROT13_DEFINITION } from './rot13.definition';
import { applyRot13 } from './rot13.logic';
@Component({
  selector: 'fx-rot13',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './rot13.component.html',
  styleUrl: './rot13.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rot13Component {
  readonly def = ROT13_DEFINITION;
  readonly input = signal("Hello Fluxen!");
  readonly state = computed(() => {
    try { return { out: applyRot13(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
