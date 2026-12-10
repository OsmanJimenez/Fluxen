import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { PRIME_CHECKER_DEFINITION } from './prime-checker.definition';
import { analyzePrime } from './prime-checker.logic';

@Component({
  selector: 'fx-prime-checker',
  standalone: true,
  imports: [FormsModule, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './prime-checker.component.html',
  styleUrl: './prime-checker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrimeCheckerComponent {
  readonly def = PRIME_CHECKER_DEFINITION;
  readonly n = signal(997);
  readonly result = computed(() => analyzePrime(this.n()));
  readonly summaryText = computed(() => `${this.n()}: ${this.result().isPrime ? 'Primo' : 'Compuesto'} | Factores: ${this.result().factorization} | Siguiente primo: ${this.result().nextPrime}`);
}
