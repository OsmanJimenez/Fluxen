import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HEX_DECODER_DEFINITION } from './hex-decoder.definition';
import { decodeHexUtf8 } from './hex-decoder.logic';
@Component({
  selector: 'fx-hex-decoder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './hex-decoder.component.html',
  styleUrl: './hex-decoder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HexDecoderComponent {
  readonly def = HEX_DECODER_DEFINITION;
  readonly input = signal("46 6c 75 78 65 6e");
  readonly state = computed(() => {
    try { return { out: decodeHexUtf8(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
