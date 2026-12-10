import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { BROWSER_INFO_DEFINITION } from './browser-info.definition';
import { collectBrowserInfo } from './browser-info.logic';
@Component({
  selector: 'fx-browser-info',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './browser-info.component.html',
  styleUrl: './browser-info.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrowserInfoComponent {
  readonly def = BROWSER_INFO_DEFINITION;
  readonly rows = signal(collectBrowserInfo());
  readonly reportText = computed(() => this.rows().map((r) => `${r.label}: ${r.value}`).join('\n'));
}
