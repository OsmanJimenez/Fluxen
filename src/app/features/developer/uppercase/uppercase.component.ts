import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UPPERCASE_DEFINITION } from './uppercase.definition';
import { toUppercaseText } from './uppercase.logic';
@Component({
  selector: 'fx-uppercase',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './uppercase.component.html',
  styleUrl: './uppercase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UppercaseComponent {
  readonly def = UPPERCASE_DEFINITION;
  readonly input = signal("Hello Fluxen");
  readonly state = computed(() => {
    try { return { out: toUppercaseText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
