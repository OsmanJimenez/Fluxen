import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_FORMATTER_DEFINITION } from './css-formatter.definition';
import { formatCss } from './css-formatter.logic';
@Component({
  selector: 'fx-css-formatter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './css-formatter.component.html',
  styleUrl: './css-formatter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CssFormatterComponent {
  readonly def = CSS_FORMATTER_DEFINITION;
  readonly input = signal("body{color:#111;margin:0}.btn{padding:8px 12px}");
  readonly output = computed(() => formatCss(this.input()));
}
