import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { THREAD_SPLITTER_DEFINITION } from './thread-splitter.definition';
import { splitIntoThreadPosts, ThreadNumberingStyle } from './thread-splitter.logic';

const SAMPLE_THREAD = `Diseñar aplicaciones web locales y privadas cambia por completo la arquitectura del frontend moderno. En lugar de depender de servidores para cada pequeña conversión, el navegador actual ofrece Canvas, Web Crypto y WebAssembly con rendimiento sorprendente.

Al separar cada herramienta en su propia vertical slice con lógica pura, pruebas semánticas y carga diferida, el mantenimiento se vuelve predecible y el bundle inicial se mantiene liviano incluso con cientos de utilidades.

¿Qué flujo de trabajo prefieres ejecutar 100% offline en tu navegador?`;

@Component({
  selector: 'fx-feat-thread-splitter',
  standalone: true,
  imports: [AtralumeBadge, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './thread-splitter.component.html',
  styleUrl: './thread-splitter.component.scss',
})
export class ThreadSplitterComponent {
  readonly definition = THREAD_SPLITTER_DEFINITION;
  readonly presets = [
    { label: 'X (280)', limit: 280 },
    { label: 'Bluesky (300)', limit: 300 },
    { label: 'Threads / Mastodon (500)', limit: 500 },
  ] as const;

  readonly source = signal(SAMPLE_THREAD);
  readonly maxLength = signal(280);
  readonly numbering = signal<ThreadNumberingStyle>('fraction');

  readonly posts = computed(() =>
    splitIntoThreadPosts(this.source(), {
      maxLength: this.maxLength(),
      numbering: this.numbering(),
    }),
  );

  readonly allJoined = computed(() => this.posts().map((p) => p.text).join('\n\n---\n\n'));

  onSourceInput(event: Event): void {
    this.source.set((event.target as HTMLTextAreaElement).value);
  }

  onLimitInput(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    if (Number.isFinite(val)) this.maxLength.set(Math.max(40, Math.min(2000, Math.round(val))));
  }

  onNumberingChange(event: Event): void {
    this.numbering.set((event.target as HTMLSelectElement).value as ThreadNumberingStyle);
  }

  clear(): void {
    this.source.set('');
  }
}
