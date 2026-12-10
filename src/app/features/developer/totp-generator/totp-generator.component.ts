import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TOTP_GENERATOR_DEFINITION } from './totp-generator.definition';
import { computeTotp } from './totp-generator.logic';
@Component({
  selector: 'fx-totp-generator',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeCopyButton],
  templateUrl: './totp-generator.component.html',
  styleUrl: './totp-generator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TotpGeneratorComponent implements OnDestroy {
  readonly def = TOTP_GENERATOR_DEFINITION;
  readonly secret = signal('JBSWY3DPEHPK3PXP');
  readonly code = signal('------');
  readonly remaining = signal(30);
  readonly error = signal<string | null>(null);
  private readonly timer = setInterval(() => void this.refresh(), 1000);
  constructor() { void this.refresh(); }
  async refresh() {
    this.error.set(null);
    try { const r = await computeTotp(this.secret()); this.code.set(r.code); this.remaining.set(r.remainingSec); }
    catch (e) { this.error.set(e instanceof Error ? e.message : 'Secreto Base32 inválido'); }
  }
  ngOnDestroy() { clearInterval(this.timer); }
}
