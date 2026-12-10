import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTTPIE_GENERATOR_DEFINITION } from './httpie-generator.definition';
import { generateRequestCode } from './httpie-generator.logic';
@Component({
  selector: 'fx-httpie-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './httpie-generator.component.html',
  styleUrl: './httpie-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HttpieGeneratorComponent {
  readonly def = HTTPIE_GENERATOR_DEFINITION;
  readonly method = signal('POST');
  readonly url = signal('https://api.example.com/v1/users');
  readonly headers = signal('Content-Type: application/json\nAuthorization: Bearer YOUR_TOKEN');
  readonly body = signal('{"name":"Ada"}');
  readonly code = computed(() => generateRequestCode(this.method(), this.url(), this.headers(), this.body()));
}
