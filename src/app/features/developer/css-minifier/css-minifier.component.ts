import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_MINIFIER_DEFINITION } from './css-minifier.definition';
import { minifyCss } from './css-minifier.logic';
@Component({
  selector: 'fx-css-minifier',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './css-minifier.component.html',
  styleUrl: './css-minifier.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CssMinifierComponent {
  readonly def = CSS_MINIFIER_DEFINITION;
  readonly input = signal("/* reset */\\nbody { color: #111; margin: 0px; }");
  readonly output = computed(() => minifyCss(this.input()));
}
