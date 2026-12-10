import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BASE32_ENCODER_DEFINITION } from './base32-encoder.definition';
import { encodeBase32Text, decodeBase32Text } from './base32-encoder.logic';
@Component({
  selector: 'fx-base32-encoder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './base32-encoder.component.html',
  styleUrl: './base32-encoder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Base32EncoderComponent {
  readonly def = BASE32_ENCODER_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("Fluxen");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? encodeBase32Text(this.input()) : decodeBase32Text(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
