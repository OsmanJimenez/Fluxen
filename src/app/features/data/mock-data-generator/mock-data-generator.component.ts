import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MOCK_DATA_GENERATOR_DEFINITION } from './mock-data-generator.definition';
import { generateMockRecords } from './mock-data-generator.logic';

@Component({
  selector: 'fx-feat-mock-data-generator',
  standalone: true,
  imports: [AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mock-data-generator.component.html',
  styleUrl: './mock-data-generator.component.scss',
})
export class MockDataGeneratorComponent {
  readonly definition = MOCK_DATA_GENERATOR_DEFINITION;
  readonly count = signal(10);
  readonly nonce = signal(0);
  readonly jsonOutput = computed(() => {
    this.nonce();
    return JSON.stringify(generateMockRecords(this.count()), null, 2);
  });

  onCount(e: Event): void { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.count.set(Math.max(1, Math.min(200, Math.round(v)))); }
  regenerate(): void { this.nonce.update((v) => v + 1); }
  download(): void { triggerBlobDownload(new Blob([this.jsonOutput()], { type: 'application/json' }), 'mock-data.json'); }
}
