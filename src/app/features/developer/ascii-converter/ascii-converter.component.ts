import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { ASCII_CONVERTER_DEFINITION } from './ascii-converter.definition';
import { textToAsciiCodes, asciiCodesToText } from './ascii-converter.logic';
@Component({
  selector: 'fx-ascii-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './ascii-converter.component.html',
  styleUrl: './ascii-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AsciiConverterComponent {
  readonly def = ASCII_CONVERTER_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("Fluxen");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? textToAsciiCodes(this.input()) : asciiCodesToText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
