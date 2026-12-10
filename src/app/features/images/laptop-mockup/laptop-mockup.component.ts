import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MockupStudioShellComponent } from '../../../shared/shells/mockup-studio-shell.component';
import { LAPTOP_MOCKUP_DEFINITION } from './laptop-mockup.definition';

@Component({
  selector: 'fx-feat-laptop-mockup',
  standalone: true,
  imports: [FeaturePageShellComponent, MockupStudioShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './laptop-mockup.component.html',
  styleUrl: './laptop-mockup.component.scss',
})
export class LaptopMockupComponent {
  readonly definition = LAPTOP_MOCKUP_DEFINITION;
}
