import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { RANDOM_PICKER_DEFINITION } from './random-picker.definition';
import { pickRandomWinners } from './random-picker.logic';
@Component({
  selector: 'fx-random-picker',
  standalone: true,
  imports: [FormsModule, AtralumeButton, FeaturePageShellComponent],
  templateUrl: './random-picker.component.html',
  styleUrl: './random-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomPickerComponent {
  readonly def = RANDOM_PICKER_DEFINITION;
  readonly raw = signal('Ana\nBruno\nCarla\nDiego\nElena');
  readonly winnersCount = signal(1);
  readonly result = signal(pickRandomWinners('Ana\nBruno\nCarla\nDiego\nElena', 1));
  pick() { this.result.set(pickRandomWinners(this.raw(), this.winnersCount())); }
}
