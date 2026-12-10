import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_PLAYGROUND_DEFINITION } from './css-playground.definition';
import { buildCssPreviewDoc } from './css-playground.logic';
@Component({
  selector: 'fx-css-playground',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './css-playground.component.html',
  styleUrl: './css-playground.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CssPlaygroundComponent {
  readonly def = CSS_PLAYGROUND_DEFINITION;
  readonly html = signal('<div class="card"><h2>Hola CSS</h2><p>Edita las reglas en vivo.</p></div>');
  readonly css = signal('.card { padding: 20px; border-radius: 12px; background: #0f172a; color: #f8fafc; }');
  readonly srcdoc = computed(() => buildCssPreviewDoc(this.html(), this.css()));
}
