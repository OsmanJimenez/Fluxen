import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BINARY_CONVERTER_DEFINITION } from './binary-converter.definition';
import { textToBinary, binaryToText } from './binary-converter.logic';
@Component({
  selector: 'fx-binary-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './binary-converter.component.html',
  styleUrl: './binary-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BinaryConverterComponent {
  readonly def = BINARY_CONVERTER_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("Hi");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? textToBinary(this.input()) : binaryToText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
