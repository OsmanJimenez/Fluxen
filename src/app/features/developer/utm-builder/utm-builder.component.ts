import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { UTM_BUILDER_DEFINITION } from './utm-builder.definition';
import { buildUtmUrl } from './utm-builder.logic';
@Component({
  selector: 'fx-utm-builder',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './utm-builder.component.html',
  styleUrl: './utm-builder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UtmBuilderComponent {
  readonly def = UTM_BUILDER_DEFINITION;
  readonly base = signal('https://osmanjimenez.github.io/Fluxen/');
  readonly source = signal('newsletter');
  readonly medium = signal('email');
  readonly campaign = signal('launch_2026');
  readonly term = signal('');
  readonly content = signal('');
  readonly url = computed(() => buildUtmUrl(this.base(), this.source(), this.medium(), this.campaign(), this.term(), this.content()));
}
