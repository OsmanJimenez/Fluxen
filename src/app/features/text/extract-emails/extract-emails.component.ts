import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { EXTRACT_EMAILS_DEFINITION } from './extract-emails.definition';
import { extractMatches } from './extract-emails.logic';

@Component({
  selector: 'fx-feat-extract-emails',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extract-emails.component.html',
  styleUrl: './extract-emails.component.scss',
})
export class ExtractEmailsComponent {
  readonly definition = EXTRACT_EMAILS_DEFINITION;
  readonly input = signal("Contacta a soporte@fluxen.app o ventas@ejemplo.org (copia a soporte@fluxen.app).");
  readonly deduplicate = signal(true);
  readonly items = computed(() => extractMatches(this.input(), this.deduplicate()));
  readonly joined = computed(() => this.items().join('\n'));
  onInput(e: Event): void { this.input.set((e.target as HTMLTextAreaElement).value); }
}
