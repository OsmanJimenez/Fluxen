import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CAPTION_FORMATTER_DEFINITION } from './caption-formatter.definition';
import { formatSocialCaption } from './caption-formatter.logic';

const SAMPLE_CAPTION = `Lanzamos la nueva versión de Fluxen.

Qué incluye:
- Procesamiento 100% local
- Sin servidores ni telemetría
- Más de 500 utilidades listas offline

¿Cuál herramienta usas todos los días?`;

@Component({
  selector: 'fx-feat-caption-formatter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './caption-formatter.component.html',
  styleUrl: './caption-formatter.component.scss',
})
export class CaptionFormatterComponent {
  readonly definition = CAPTION_FORMATTER_DEFINITION;

  readonly source = signal(SAMPLE_CAPTION);
  readonly preserveBlankLines = signal(true);
  readonly normalizeBullets = signal(true);
  readonly bulletSymbol = signal('✦');
  readonly ctaLine = signal('Guarda este post para tenerlo a mano.');
  readonly spacing = signal(1);

  readonly result = computed(() =>
    formatSocialCaption(this.source(), {
      preserveBlankLines: this.preserveBlankLines(),
      normalizeBullets: this.normalizeBullets(),
      bulletSymbol: this.bulletSymbol(),
      hashtagBlockSpacing: this.spacing(),
      ctaLine: this.ctaLine(),
    }),
  );

  onSourceInput(event: Event): void {
    this.source.set((event.target as HTMLTextAreaElement).value);
  }

  onCtaInput(event: Event): void {
    this.ctaLine.set((event.target as HTMLInputElement).value);
  }

  onBulletChange(event: Event): void {
    this.bulletSymbol.set((event.target as HTMLSelectElement).value);
  }

  onSpacingChange(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.spacing.set(Math.max(1, Math.min(4, Math.round(val))));
  }

  clear(): void {
    this.source.set('');
    this.ctaLine.set('');
  }
}
