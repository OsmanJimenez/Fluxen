import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MockupStudioShellComponent } from '../../../shared/shells/mockup-studio-shell.component';
import { PHONE_MOCKUP_DEFINITION } from './phone-mockup.definition';

@Component({
  selector: 'fx-feat-phone-mockup',
  standalone: true,
  imports: [FeaturePageShellComponent, MockupStudioShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './phone-mockup.component.html',
  styleUrl: './phone-mockup.component.scss',
})
export class PhoneMockupComponent {
  readonly definition = PHONE_MOCKUP_DEFINITION;
}
