import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_MINIFIER_DEFINITION } from './html-minifier.definition';
import { minifyHtml } from './html-minifier.logic';
@Component({
  selector: 'fx-html-minifier',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './html-minifier.component.html',
  styleUrl: './html-minifier.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HtmlMinifierComponent {
  readonly def = HTML_MINIFIER_DEFINITION;
  readonly input = signal("<!-- note -->\\n<div>  <p>Hola</p>  </div>");
  readonly output = computed(() => minifyHtml(this.input()));
}
