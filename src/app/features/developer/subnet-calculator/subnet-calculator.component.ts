import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SUBNET_CALCULATOR_DEFINITION } from './subnet-calculator.definition';
import { computeSubnetInfo } from './subnet-calculator.logic';
@Component({
  selector: 'fx-subnet-calculator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './subnet-calculator.component.html',
  styleUrl: './subnet-calculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubnetCalculatorComponent {
  readonly def = SUBNET_CALCULATOR_DEFINITION;
  readonly cidr = signal('10.0.12.5/22');
  readonly res = computed(() => computeSubnetInfo(this.cidr()));
}
