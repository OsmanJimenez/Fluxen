import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_PATTERN_GENERATOR_DEFINITION } from './css-pattern-generator.definition';
import { CssPatternType, buildCssPattern } from './css-pattern-generator.logic';

@Component({
  selector: 'fx-feat-css-pattern-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './css-pattern-generator.component.html',
  styleUrl: './css-pattern-generator.component.scss',
})
export class CssPatternGeneratorComponent {
  readonly definition = CSS_PATTERN_GENERATOR_DEFINITION;

  readonly type = signal<CssPatternType>('grid');
  readonly sizePx = signal(24);
  readonly fgColor = signal('#334155');
  readonly bgColor = signal('#0f172a');

  readonly pattern = computed(() =>
    buildCssPattern({
      type: this.type(),
      sizePx: this.sizePx(),
      fgColor: this.fgColor(),
      bgColor: this.bgColor(),
    }),
  );
}
