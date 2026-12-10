import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BASE64_DEFINITION } from './base64.definition';
import { encodeBase64, decodeBase64 } from './base64.logic';
@Component({
  selector: 'fx-base64',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './base64.component.html',
  styleUrl: './base64.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Base64Component {
  readonly def = BASE64_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("Hola Fluxen 🚀");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? encodeBase64(this.input()) : decodeBase64(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
