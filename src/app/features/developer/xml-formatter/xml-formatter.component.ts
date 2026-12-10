import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { XML_FORMATTER_DEFINITION } from './xml-formatter.definition';
import { formatXml, minifyXml } from './xml-formatter.logic';
@Component({
  selector: 'fx-xml-formatter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './xml-formatter.component.html',
  styleUrl: './xml-formatter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class XmlFormatterComponent {
  readonly def = XML_FORMATTER_DEFINITION;
  readonly input = signal('<catalog><item id="1"><name>Fluxen</name></item></catalog>');
  readonly mode = signal<'pretty' | 'minify'>('pretty');
  readonly output = computed(() => this.mode() === 'pretty' ? formatXml(this.input()) : minifyXml(this.input()));
}
