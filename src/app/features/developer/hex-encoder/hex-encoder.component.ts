import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HEX_ENCODER_DEFINITION } from './hex-encoder.definition';
import { encodeHexUtf8 } from './hex-encoder.logic';
@Component({
  selector: 'fx-hex-encoder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './hex-encoder.component.html',
  styleUrl: './hex-encoder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HexEncoderComponent {
  readonly def = HEX_ENCODER_DEFINITION;
  readonly input = signal("Fluxen");
  readonly state = computed(() => {
    try { return { out: encodeHexUtf8(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
