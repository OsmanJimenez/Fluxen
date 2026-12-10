import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IP_CONVERTER_DEFINITION } from './ip-converter.definition';
import { convertIpv4Representations } from './ip-converter.logic';
@Component({
  selector: 'fx-ip-converter',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './ip-converter.component.html',
  styleUrl: './ip-converter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IpConverterComponent {
  readonly def = IP_CONVERTER_DEFINITION;
  readonly ip = signal('192.168.1.1');
  readonly res = computed(() => convertIpv4Representations(this.ip()));
}
