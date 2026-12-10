import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HTTP_CLIENT_DEFINITION } from './http-client.definition';
import { parseHeaderLines } from './http-client.logic';
@Component({
  selector: 'fx-http-client',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './http-client.component.html',
  styleUrl: './http-client.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HttpClientComponent {
  readonly def = HTTP_CLIENT_DEFINITION;
  readonly method = signal('GET');
  readonly url = signal('https://httpbin.org/get');
  readonly headersRaw = signal('Accept: application/json');
  readonly body = signal('');
  readonly loading = signal(false);
  readonly status = signal('');
  readonly responseBody = signal('');
  readonly error = signal<string | null>(null);
  async send() {
    this.loading.set(true); this.error.set(null); this.status.set(''); this.responseBody.set('');
    const t0 = performance.now();
    try {
      const init: RequestInit = { method: this.method(), headers: parseHeaderLines(this.headersRaw()) };
      if (this.body() && this.method() !== 'GET' && this.method() !== 'HEAD') init.body = this.body();
      const res = await fetch(this.url(), init);
      const txt = await res.text();
      this.status.set(`${res.status} ${res.statusText} (${Math.round(performance.now() - t0)} ms)`);
      this.responseBody.set(txt);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message + ' (verifica CORS del servidor destino)' : 'Error de red');
    } finally { this.loading.set(false); }
  }
}
