import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { USER_AGENT_DEFINITION } from './user-agent.definition';
import { parseUserAgent } from './user-agent.logic';
@Component({
  selector: 'fx-user-agent',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent],
  templateUrl: './user-agent.component.html',
  styleUrl: './user-agent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserAgentComponent {
  readonly def = USER_AGENT_DEFINITION;
  readonly ua = signal(typeof navigator !== 'undefined' ? navigator.userAgent : 'Mozilla/5.0 Chrome/130.0');
  readonly parsed = computed(() => parseUserAgent(this.ua()));
}
