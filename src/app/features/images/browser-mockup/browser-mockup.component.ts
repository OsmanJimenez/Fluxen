import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MockupStudioShellComponent } from '../../../shared/shells/mockup-studio-shell.component';
import { BROWSER_MOCKUP_DEFINITION } from './browser-mockup.definition';

@Component({
  selector: 'fx-feat-browser-mockup',
  standalone: true,
  imports: [FeaturePageShellComponent, MockupStudioShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './browser-mockup.component.html',
  styleUrl: './browser-mockup.component.scss',
})
export class BrowserMockupComponent {
  readonly definition = BROWSER_MOCKUP_DEFINITION;
}
