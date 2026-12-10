import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { REGEX_LIBRARY_DEFINITION } from './regex-library.definition';
import { filterRegexLibrary } from './regex-library.logic';
@Component({
  selector: 'fx-regex-library',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './regex-library.component.html',
  styleUrl: './regex-library.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegexLibraryComponent {
  readonly def = REGEX_LIBRARY_DEFINITION;
  readonly query = signal('');
  readonly items = computed(() => filterRegexLibrary(this.query()));
}
