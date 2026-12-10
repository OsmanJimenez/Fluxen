import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SEMVER_PARSER_DEFINITION } from './semver-parser.definition';
import { inspectSemVer } from './semver-parser.logic';
@Component({
  selector: 'fx-semver-parser',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './semver-parser.component.html',
  styleUrl: './semver-parser.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SemverParserComponent {
  readonly def = SEMVER_PARSER_DEFINITION;
  readonly input = signal('v3.14.2-rc.1+build.2026');
  readonly parsed = computed(() => inspectSemVer(this.input()));
}
