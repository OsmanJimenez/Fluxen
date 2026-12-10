import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IP_RANGE_TO_CIDR_DEFINITION } from './ip-range-to-cidr.definition';
import { computeRangeCidrs } from './ip-range-to-cidr.logic';
@Component({
  selector: 'fx-ip-range-to-cidr',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './ip-range-to-cidr.component.html',
  styleUrl: './ip-range-to-cidr.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IpRangeToCidrComponent {
  readonly def = IP_RANGE_TO_CIDR_DEFINITION;
  readonly startIp = signal('192.168.1.0');
  readonly endIp = signal('192.168.3.255');
  readonly res = computed(() => computeRangeCidrs(this.startIp(), this.endIp()));
  readonly copyText = computed(() => this.res().cidrs.join('\n'));
}
