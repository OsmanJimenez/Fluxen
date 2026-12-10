import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommercialDocStudioComponent } from '../../../shared/shells/commercial-doc-studio.component';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CREDIT_NOTE_DEFINITION } from './credit-note.definition';
import { DEFAULT_PAYLOAD } from './credit-note.logic';

@Component({
  selector: 'fx-feat-credit-note',
  standalone: true,
  imports: [CommercialDocStudioComponent, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './credit-note.component.html',
  styleUrl: './credit-note.component.scss',
})
export class CreditNoteComponent {
  readonly definition = CREDIT_NOTE_DEFINITION;
  readonly initialPayload = DEFAULT_PAYLOAD;
}
