import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { DPI_CALCULATOR_DEFINITION } from './dpi-calculator.definition';
import { calculateDpiMetrics } from './dpi-calculator.logic';

@Component({
  selector: 'fx-feat-dpi-calculator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dpi-calculator.component.html',
  styleUrl: './dpi-calculator.component.scss',
})
export class DpiCalculatorComponent {
  readonly definition = DPI_CALCULATOR_DEFINITION;
  readonly width = signal(2560);
  readonly height = signal(1440);
  readonly diagonal = signal(27);

  readonly state = computed(() => {
    try { return { data: calculateDpiMetrics(this.width(), this.height(), this.diagonal()), error: null }; }
    catch (err) { return { data: null, error: err instanceof Error ? err.message : 'Valores inválidos.' }; }
  });
  readonly metrics = computed(() => this.state().data);
  readonly errorMessage = computed(() => this.state().error);

  applyPreset(w: number, h: number, diag: number): void {
    this.width.set(w);
    this.height.set(h);
    this.diagonal.set(diag);
  }
}
