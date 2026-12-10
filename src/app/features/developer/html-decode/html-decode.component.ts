import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_DECODE_DEFINITION } from './html-decode.definition';
import { decodeHtml } from './html-decode.logic';
@Component({
  selector: 'fx-html-decode',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './html-decode.component.html',
  styleUrl: './html-decode.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HtmlDecodeComponent {
  readonly def = HTML_DECODE_DEFINITION;
  readonly input = signal("&lt;div&gt;A &amp; B &#39;ok&#39;&lt;/div&gt;");
  readonly state = computed(() => {
    try { return { out: decodeHtml(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
