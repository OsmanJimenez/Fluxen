import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { WHITESPACE_VISUALIZER_DEFINITION } from './whitespace-visualizer.definition';
import { visualizeWhitespace } from './whitespace-visualizer.logic';
@Component({
  selector: 'fx-whitespace-visualizer',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './whitespace-visualizer.component.html',
  styleUrl: './whitespace-visualizer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhitespaceVisualizerComponent {
  readonly def = WHITESPACE_VISUALIZER_DEFINITION;
  readonly input = signal('Hola\tmundo\u00a0oculto\u200b!\nSegunda línea  ');
  readonly res = computed(() => visualizeWhitespace(this.input()));
}
