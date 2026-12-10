import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CIDR_SPLITTER_DEFINITION } from './cidr-splitter.definition';
import { splitCidrSubnets } from './cidr-splitter.logic';
@Component({
  selector: 'fx-cidr-splitter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './cidr-splitter.component.html',
  styleUrl: './cidr-splitter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CidrSplitterComponent {
  readonly def = CIDR_SPLITTER_DEFINITION;
  readonly cidr = signal('10.0.0.0/22');
  readonly newPrefix = signal(24);
  readonly res = computed(() => splitCidrSubnets(this.cidr(), this.newPrefix()));
  readonly listText = computed(() => this.res().subnets.map((s) => s.cidr).join('\n'));
}
