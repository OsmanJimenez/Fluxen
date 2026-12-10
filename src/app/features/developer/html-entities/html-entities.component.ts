import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTML_ENTITIES_DEFINITION } from './html-entities.definition';
import { encodeHtml } from './html-entities.logic';
@Component({
  selector: 'fx-html-entities',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './html-entities.component.html',
  styleUrl: './html-entities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HtmlEntitiesComponent {
  readonly def = HTML_ENTITIES_DEFINITION;
  readonly input = signal("<div class=\"a\">A & B</div>");
  readonly state = computed(() => {
    try { return { out: encodeHtml(this.input()), error: null as string | null }; }
    catch (e) { return { out: '', error: e instanceof Error ? e.message : 'Error de transformación' }; }
  });
  clear() { this.input.set(''); }
}
