import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_PLAYGROUND_DEFINITION } from './html-playground.definition';
import { buildSandboxHtmlDoc } from './html-playground.logic';
@Component({
  selector: 'fx-html-playground',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './html-playground.component.html',
  styleUrl: './html-playground.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HtmlPlaygroundComponent {
  readonly def = HTML_PLAYGROUND_DEFINITION;
  readonly html = signal('<button id="btn">Contar: 0</button>');
  readonly css = signal('button { padding: 10px 16px; border-radius: 8px; cursor: pointer; }');
  readonly js = signal('let n = 0; const b = document.getElementById("btn"); b.onclick = () => { b.textContent = "Contar: " + (++n); };');
  readonly srcdoc = computed(() => buildSandboxHtmlDoc(this.html(), this.css(), this.js()));
}
