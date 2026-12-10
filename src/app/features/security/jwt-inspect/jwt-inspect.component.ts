import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JWT_INSPECT_DEFINITION } from './jwt-inspect.definition';
import { inspectJwtToken, JwtInspectResult } from './jwt-inspect.logic';

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkZsdXhlbiBVc2VyIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjIwMDAwMDAwMDB9.demo-signature-segment';

@Component({
  selector: 'fx-feat-jwt-inspect',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './jwt-inspect.component.html',
  styleUrl: './jwt-inspect.component.scss',
})
export class JwtInspectComponent {
  readonly definition = JWT_INSPECT_DEFINITION;
  readonly tokenInput = signal(SAMPLE_JWT);

  readonly inspection = computed<{ result: JwtInspectResult | null; error: string | null }>(() => {
    const raw = this.tokenInput();
    if (!raw.trim()) return { result: null, error: null };
    try {
      return { result: inspectJwtToken(raw), error: null };
    } catch (err) {
      return {
        result: null,
        error: err instanceof Error ? err.message : 'Token JWT inválido.',
      };
    }
  });

  onInput(event: Event): void {
    this.tokenInput.set((event.target as HTMLTextAreaElement).value);
  }

  loadSample(): void {
    this.tokenInput.set(SAMPLE_JWT);
  }

  clear(): void {
    this.tokenInput.set('');
  }
}
