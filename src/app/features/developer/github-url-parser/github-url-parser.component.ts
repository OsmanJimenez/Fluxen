import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GITHUB_URL_PARSER_DEFINITION } from './github-url-parser.definition';
import { parseGithubUrl } from './github-url-parser.logic';
@Component({
  selector: 'fx-github-url-parser',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './github-url-parser.component.html',
  styleUrl: './github-url-parser.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GithubUrlParserComponent {
  readonly def = GITHUB_URL_PARSER_DEFINITION;
  readonly url = signal('https://github.com/OsmanJimenez/Fluxen/blob/main/package.json');
  readonly info = computed(() => parseGithubUrl(this.url()));
}
