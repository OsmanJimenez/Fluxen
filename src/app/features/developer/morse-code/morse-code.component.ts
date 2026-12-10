import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MORSE_CODE_DEFINITION } from './morse-code.definition';
import { encodeMorse, decodeMorse } from './morse-code.logic';
@Component({
  selector: 'fx-morse-code',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './morse-code.component.html',
  styleUrl: './morse-code.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MorseCodeComponent {
  readonly def = MORSE_CODE_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("SOS FLUXEN");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? encodeMorse(this.input()) : decodeMorse(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
