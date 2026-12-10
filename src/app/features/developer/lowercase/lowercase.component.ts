import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LOWERCASE_DEFINITION } from './lowercase.definition';
import { toLowercaseText } from './lowercase.logic';
@Component({
  selector: 'fx-lowercase',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './lowercase.component.html',
  styleUrl: './lowercase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LowercaseComponent {
  readonly def = LOWERCASE_DEFINITION;
  readonly input = signal("Hello FLUXEN");
  readonly state = computed(() => {
    try { return { out: toLowercaseText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
