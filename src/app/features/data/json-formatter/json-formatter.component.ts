import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { JsonIndentMode, processJson } from './json-formatter.logic';

const SAMPLE_JSON = `{
  "suite": "Fluxen",
  "architecture": "vertical-slice",
  "localOnly": true,
  "metrics": { "offline": true, "telemetry": false }
}`;

@Component({
  selector: 'fx-json-formatter',
  standalone: true,
  imports: [FormsModule, RouterLink, AtralumeButton, AtralumeBadge, AtralumeCopyButton, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './json-formatter.component.html',
  styleUrl: './json-formatter.component.scss',
})
export class JsonFormatterComponent {
  readonly sample = SAMPLE_JSON;
  readonly input = signal(SAMPLE_JSON);
  readonly indent = signal<JsonIndentMode>('2');
  readonly sortKeys = signal(false);

  readonly result = computed(() =>
    processJson(this.input(), { indent: this.indent(), sortKeys: this.sortKeys() })
  );

  download(): void {
    const out = this.result().output;
    if (!out) return;
    triggerBlobDownload(new Blob([out], { type: 'application/json;charset=utf-8' }), 'formatted.json');
  }
}
