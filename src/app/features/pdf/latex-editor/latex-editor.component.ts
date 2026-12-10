import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { LATEX_EDITOR_DEFINITION } from './latex-editor.definition';
import { LATEX_BLOCKED_REASON } from './latex-editor.logic';

@Component({
  selector: 'fx-feat-latex-editor',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './latex-editor.component.html',
  styleUrl: './latex-editor.component.scss',
})
export class LatexEditorComponent {
  readonly definition = LATEX_EDITOR_DEFINITION;
  readonly reason = LATEX_BLOCKED_REASON;
}
