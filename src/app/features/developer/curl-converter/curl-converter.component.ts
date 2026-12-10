import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CURL_CONVERTER_DEFINITION } from './curl-converter.definition';
import { convertCurlCommand, CurlTarget } from './curl-converter.logic';
@Component({
  selector: 'fx-curl-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './curl-converter.component.html',
  styleUrl: './curl-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurlConverterComponent {
  readonly def = CURL_CONVERTER_DEFINITION;
  readonly curl = signal("curl -X POST 'https://api.example.com/items' -H 'Content-Type: application/json' -d '{\"name\":\"Fluxen\"}'");
  readonly target = signal<CurlTarget>('fetch');
  readonly out = computed(() => convertCurlCommand(this.curl(), this.target()));
}
