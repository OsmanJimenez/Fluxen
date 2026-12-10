import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FIND_REPLACE_DEFINITION } from './find-replace.definition';
import { applyFindAndReplace } from './find-replace.logic';

@Component({
  selector: 'fx-feat-find-replace',
  standalone: true,
  imports: [AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './find-replace.component.html',
  styleUrl: './find-replace.component.scss',
})
export class FindReplaceComponent {
  readonly definition = FIND_REPLACE_DEFINITION;
  readonly text = signal('Hola mundo. El mundo es local.');
  readonly find = signal('mundo');
  readonly replaceWith = signal('Fluxen');
  readonly useRegex = signal(false);
  readonly caseSensitive = signal(false);

  readonly state = computed(() => {
    try { return { data: applyFindAndReplace(this.text(), this.find(), this.replaceWith(), this.useRegex(), this.caseSensitive()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'Expresión regular inválida.' }; }
  });

  onStr(t: { set(v: string): void }, e: Event): void { t.set((e.target as HTMLInputElement | HTMLTextAreaElement).value); }
}
