import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CODE_POINT_CONVERTER_DEFINITION } from './code-point-converter.definition';
import { textToCodePoints, codePointsToText } from './code-point-converter.logic';
@Component({
  selector: 'fx-code-point-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './code-point-converter.component.html',
  styleUrl: './code-point-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodePointConverterComponent {
  readonly def = CODE_POINT_CONVERTER_DEFINITION;
  readonly mode = signal<'encode' | 'decode'>('encode');
  readonly input = signal("A€🚀");
  readonly state = computed(() => {
    try { return { out: this.mode() === 'encode' ? textToCodePoints(this.input()) : codePointsToText(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de conversión' }; }
  });
  swap() { const cur = this.state().out; this.mode.update((m) => m === 'encode' ? 'decode' : 'encode'); if (cur) this.input.set(cur); }
}
