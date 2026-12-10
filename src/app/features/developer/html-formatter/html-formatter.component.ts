import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_FORMATTER_DEFINITION } from './html-formatter.definition';
import { formatHtml } from './html-formatter.logic';
@Component({
  selector: 'fx-html-formatter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './html-formatter.component.html',
  styleUrl: './html-formatter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HtmlFormatterComponent {
  readonly def = HTML_FORMATTER_DEFINITION;
  readonly input = signal("<div><h1>Hola</h1><p>Mundo</p></div>");
  readonly output = computed(() => formatHtml(this.input()));
}
