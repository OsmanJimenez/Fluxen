import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { OCTAL_CONVERTER_DEFINITION } from './octal-converter.definition';
import { textToOctal, octalToText } from './octal-converter.logic';
@Component({
  selector: 'fx-octal-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './octal-converter.component.html',
  styleUrl: './octal-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OctalConverterComponent {
  readonly def = OCTAL_CONVERTER_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("Hi");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? textToOctal(this.input()) : octalToText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
