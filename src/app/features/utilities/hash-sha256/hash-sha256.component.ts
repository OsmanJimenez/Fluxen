import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { HASH_SHA256_DEFINITION } from './hash-sha256.definition';
import { computeDigestHex, DigestAlg } from './hash-sha256.logic';
@Component({
  selector: 'fx-hash-sha256',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './hash-sha256.component.html',
  styleUrl: './hash-sha256.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HashSha256Component {
  readonly def = HASH_SHA256_DEFINITION;
  readonly text = signal('Fluxen');
  readonly expected = signal('');
  readonly alg = signal<DigestAlg>('SHA-256');
  readonly digest = signal('');
  readonly matches = computed(() => Boolean(this.expected().trim()) && this.expected().trim().toLowerCase() === this.digest().toLowerCase());
  constructor() { void this.hashText(); }
  async hashText() {
    this.digest.set(await computeDigestHex(new TextEncoder().encode(this.text()), this.alg()));
  }
  async onFile(ev: Event) {
    const f = (ev.target as HTMLInputElement).files?.[0];
    if (!f) return;
    this.digest.set(await computeDigestHex(new Uint8Array(await f.arrayBuffer()), this.alg()));
  }
}
