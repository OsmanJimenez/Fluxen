import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FETCH_GENERATOR_DEFINITION } from './fetch-generator.definition';
import { generateRequestCode } from './fetch-generator.logic';
@Component({
  selector: 'fx-fetch-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './fetch-generator.component.html',
  styleUrl: './fetch-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FetchGeneratorComponent {
  readonly def = FETCH_GENERATOR_DEFINITION;
  readonly method = signal('POST');
  readonly url = signal('https://api.example.com/v1/users');
  readonly headers = signal('Content-Type: application/json\nAuthorization: Bearer YOUR_TOKEN');
  readonly body = signal('{"name":"Ada"}');
  readonly code = computed(() => generateRequestCode(this.method(), this.url(), this.headers(), this.body()));
}
