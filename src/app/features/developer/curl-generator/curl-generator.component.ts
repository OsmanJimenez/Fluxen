import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CURL_GENERATOR_DEFINITION } from './curl-generator.definition';
import { generateRequestCode } from './curl-generator.logic';
@Component({
  selector: 'fx-curl-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './curl-generator.component.html',
  styleUrl: './curl-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurlGeneratorComponent {
  readonly def = CURL_GENERATOR_DEFINITION;
  readonly method = signal('POST');
  readonly url = signal('https://api.example.com/v1/users');
  readonly headers = signal('Content-Type: application/json\nAuthorization: Bearer YOUR_TOKEN');
  readonly body = signal('{"name":"Ada"}');
  readonly code = computed(() => generateRequestCode(this.method(), this.url(), this.headers(), this.body()));
}
