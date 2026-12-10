import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { URL_DECODER_DEFINITION } from './url-decoder.definition';
import { decodeUrlText } from './url-decoder.logic';
@Component({
  selector: 'fx-url-decoder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './url-decoder.component.html',
  styleUrl: './url-decoder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UrlDecoderComponent {
  readonly def = URL_DECODER_DEFINITION;
  readonly input = signal("https%3A%2F%2Ffluxen.app%2F%3Fq%3Dhola%20mundo");
  readonly state = computed(() => {
    try { return { out: decodeUrlText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
