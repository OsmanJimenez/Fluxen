import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MOCK_JSON_DEFINITION } from './mock-json.definition';
import { generateMockJsonRecords } from './mock-json.logic';
@Component({
  selector: 'fx-mock-json',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './mock-json.component.html',
  styleUrl: './mock-json.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MockJsonComponent {
  readonly def = MOCK_JSON_DEFINITION;
  readonly count = signal(5);
  readonly schema = signal('id:id, name:string, email:email, score:number, active:boolean');
  readonly json = signal(generateMockJsonRecords(5, 'id:id, name:string, email:email, score:number, active:boolean'));
  regenerate() { this.json.set(generateMockJsonRecords(this.count(), this.schema())); }
}
