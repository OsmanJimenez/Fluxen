import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DICE_ROLLER_DEFINITION } from './dice-roller.definition';
import { flipCoin, rollDice } from './dice-roller.logic';
@Component({
  selector: 'fx-dice-roller',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './dice-roller.component.html',
  styleUrl: './dice-roller.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiceRollerComponent {
  readonly def = DICE_ROLLER_DEFINITION;
  readonly count = signal(2);
  readonly sides = signal(6);
  readonly lastRoll = signal(rollDice(2, 6));
  readonly coin = signal<'Cara' | 'Cruz'>('Cara');
  roll() { this.lastRoll.set(rollDice(this.count(), this.sides())); }
  flip() { this.coin.set(flipCoin()); }
}
