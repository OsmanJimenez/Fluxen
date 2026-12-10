import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import {
  calculatePercentChange,
  calculatePercentOf,
  calculateWhatPercent,
} from './percentage-calculator.logic';

@Component({
  selector: 'fx-percentage-calculator',
  standalone: true,
  imports: [FormsModule, RouterLink, AtralumeBadge, AtralumeCopyButton, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      <header class="fx-stack" style="gap: 0.35rem;">
        <a routerLink="/" class="fx-back"><atr-icon name="fx-arrow-left" /><span>Todas las herramientas</span></a>
        <h1 style="margin:0;">Calculadora de porcentajes</h1>
        <p class="fx-muted">Cálculo instantáneo de porcentajes, proporciones y variaciones con fórmulas transparentes.</p>
      </header>

      <div class="fx-pct-grid">
        <section class="fx-card fx-stack">
          <h2>1. ¿Cuánto es X% de Y?</h2>
          <div class="fx-row">
            <label class="fx-field"><span>Porcentaje (%)</span><input type="number" class="fx-input" [ngModel]="pct1()" (ngModelChange)="pct1.set(+$event)" /></label>
            <label class="fx-field"><span>Valor base</span><input type="number" class="fx-input" [ngModel]="base1()" (ngModelChange)="base1.set(+$event)" /></label>
          </div>
          <div class="fx-result-box">
            <strong class="fx-big">{{ fmt(res1().value) }}</strong>
            <atr-badge tone="neutral" appearance="outlined" size="small">{{ res1().formula }}</atr-badge>
            <div class="fx-muted">Base + %: <strong>{{ fmt(res1().added) }}</strong> · Base − %: <strong>{{ fmt(res1().subtracted) }}</strong></div>
            <button type="button" atrCopyButton [text]="String(res1().value)">Copiar</button>
          </div>
        </section>

        <section class="fx-card fx-stack">
          <h2>2. ¿Qué porcentaje es X de Y?</h2>
          <div class="fx-row">
            <label class="fx-field"><span>Parte (X)</span><input type="number" class="fx-input" [ngModel]="part2()" (ngModelChange)="part2.set(+$event)" /></label>
            <label class="fx-field"><span>Total (Y)</span><input type="number" class="fx-input" [ngModel]="total2()" (ngModelChange)="total2.set(+$event)" /></label>
          </div>
          <div class="fx-result-box">
            @if (res2Error()) {
              <span class="fx-err">{{ res2Error() }}</span>
            } @else {
              <strong class="fx-big">{{ fmt(res2()!) }}%</strong>
              <button type="button" atrCopyButton [text]="fmt(res2()!) + '%'">Copiar</button>
            }
          </div>
        </section>

        <section class="fx-card fx-stack">
          <h2>3. Cambio porcentual (De X a Y)</h2>
          <div class="fx-row">
            <label class="fx-field"><span>Valor inicial</span><input type="number" class="fx-input" [ngModel]="from3()" (ngModelChange)="from3.set(+$event)" /></label>
            <label class="fx-field"><span>Valor final</span><input type="number" class="fx-input" [ngModel]="to3()" (ngModelChange)="to3.set(+$event)" /></label>
          </div>
          <div class="fx-result-box">
            @if (res3Error()) {
              <span class="fx-err">{{ res3Error() }}</span>
            } @else {
              <strong class="fx-big">{{ res3()!.percentChange >= 0 ? '+' : '' }}{{ fmt(res3()!.percentChange) }}%</strong>
              <div class="fx-muted">Diferencia absoluta: <strong>{{ fmt(res3()!.delta) }}</strong></div>
              <button type="button" atrCopyButton [text]="fmt(res3()!.percentChange) + '%'">Copiar</button>
            }
          </div>
        </section>
      </div>
    </div>
  `,
  styles: `
    .fx-back { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--fx-text-muted); text-decoration: none; font-size: 0.85rem; font-weight: 600; width: fit-content; }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.84rem; margin: 0; }
    h2 { margin: 0; font-size: 0.98rem; }
    .fx-pct-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; }
    .fx-field { flex: 1 1 110px; display: flex; flex-direction: column; gap: 0.25rem; span { font-size: 0.8rem; color: var(--fx-text-muted); font-weight: 600; } }
    .fx-input { padding: 0.5rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); font-size: 0.92rem; }
    .fx-result-box { padding: 0.85rem; border-radius: var(--fx-radius-sm); background: var(--fx-accent-soft); display: flex; flex-direction: column; gap: 0.4rem; align-items: flex-start; }
    .fx-big { font-size: 1.6rem; color: var(--fx-accent); }
    .fx-err { color: var(--fx-danger, #dc2626); font-size: 0.85rem; font-weight: 600; }
  `,
})
export class PercentageCalculatorComponent {
  readonly String = String;
  readonly pct1 = signal(19);
  readonly base1 = signal(250);
  readonly part2 = signal(45);
  readonly total2 = signal(180);
  readonly from3 = signal(200);
  readonly to3 = signal(260);

  readonly res1 = computed(() => calculatePercentOf(this.pct1(), this.base1()));

  readonly res2State = computed(() => {
    try { return { val: calculateWhatPercent(this.part2(), this.total2()), err: null }; }
    catch (e) { return { val: null, err: e instanceof Error ? e.message : 'Error' }; }
  });
  readonly res2 = computed(() => this.res2State().val);
  readonly res2Error = computed(() => this.res2State().err);

  readonly res3State = computed(() => {
    try { return { val: calculatePercentChange(this.from3(), this.to3()), err: null }; }
    catch (e) { return { val: null, err: e instanceof Error ? e.message : 'Error' }; }
  });
  readonly res3 = computed(() => this.res3State().val);
  readonly res3Error = computed(() => this.res3State().err);

  fmt(n: number): string {
    return Number(n.toFixed(4)).toLocaleString('es-ES', { maximumFractionDigits: 4 });
  }
}
