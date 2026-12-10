import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { URL_ENCODER_DEFINITION } from './url-encoder.definition';
import { encodeUrlText } from './url-encoder.logic';
@Component({
  selector: 'fx-url-encoder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './url-encoder.component.html',
  styleUrl: './url-encoder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UrlEncoderComponent {
  readonly def = URL_ENCODER_DEFINITION;
  readonly input = signal("hola mundo & más=1");
  readonly state = computed(() => {
    try { return { out: encodeUrlText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
