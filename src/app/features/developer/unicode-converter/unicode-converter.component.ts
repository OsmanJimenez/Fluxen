import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UNICODE_CONVERTER_DEFINITION } from './unicode-converter.definition';
import { toUnicodeEscapes, fromUnicodeEscapes } from './unicode-converter.logic';
@Component({
  selector: 'fx-unicode-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './unicode-converter.component.html',
  styleUrl: './unicode-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnicodeConverterComponent {
  readonly def = UNICODE_CONVERTER_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("Hola € 🚀");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? toUnicodeEscapes(this.input()) : fromUnicodeEscapes(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
