import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MIME_LOOKUP_DEFINITION } from './mime-lookup.definition';
import { lookupMime } from './mime-lookup.logic';
@Component({
  selector: 'fx-mime-lookup',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './mime-lookup.component.html',
  styleUrl: './mime-lookup.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MimeLookupComponent {
  readonly def = MIME_LOOKUP_DEFINITION;
  readonly query = signal('');
  readonly items = computed(() => lookupMime(this.query()));
}
