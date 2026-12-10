import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { URL_PARSER_DEFINITION } from './url-parser.definition';
import { parseUrlParts } from './url-parser.logic';
@Component({
  selector: 'fx-url-parser',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './url-parser.component.html',
  styleUrl: './url-parser.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UrlParserComponent {
  readonly def = URL_PARSER_DEFINITION;
  readonly input = signal('https://osmanjimenez.github.io:443/Fluxen/#/tools?q=pdf#top');
  readonly parts = computed(() => parseUrlParts(this.input()));
}
