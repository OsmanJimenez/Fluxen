import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { GRADIENT_GENERATOR_DEFINITION } from './gradient-generator.definition';
import {
  GRADIENT_PRESETS,
  GradientKind,
  GradientPreset,
  GradientStop,
  buildGradientCss,
  buildGradientValue,
  clampStopPosition,
} from './gradient-generator.logic';

@Component({
  selector: 'fx-feat-gradient-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gradient-generator.component.html',
  styleUrl: './gradient-generator.component.scss',
})
export class GradientGeneratorComponent {
  readonly definition = GRADIENT_GENERATOR_DEFINITION;
  readonly presets = GRADIENT_PRESETS;

  private nextId = 4;
  readonly kind = signal<GradientKind>('linear');
  readonly angleDeg = signal(135);
  readonly stops = signal<GradientStop[]>([
    { id: 's1', color: '#0ea5e9', position: 0 },
    { id: 's2', color: '#2563eb', position: 52 },
    { id: 's3', color: '#1e1b4b', position: 100 },
  ]);

  readonly gradientValue = computed(() =>
    buildGradientValue({
      kind: this.kind(),
      angleDeg: this.angleDeg(),
      stops: this.stops(),
    }),
  );

  readonly cssRule = computed(() =>
    buildGradientCss({
      kind: this.kind(),
      angleDeg: this.angleDeg(),
      stops: this.stops(),
    }),
  );

  applyPreset(preset: GradientPreset): void {
    this.kind.set(preset.kind);
    this.angleDeg.set(preset.angleDeg);
    this.stops.set(
      preset.stops.map((s) => ({
        id: `s${this.nextId++}`,
        color: s.color,
        position: s.position,
      })),
    );
  }

  addStop(): void {
    const current = this.stops();
    if (current.length >= 8) return;
    this.stops.set([
      ...current,
      { id: `s${this.nextId++}`, color: '#38bdf8', position: 50 },
    ]);
  }

  removeStop(id: string): void {
    const current = this.stops();
    if (current.length <= 2) return;
    this.stops.set(current.filter((s) => s.id !== id));
  }

  updateStopColor(id: string, color: string): void {
    this.stops.set(this.stops().map((s) => (s.id === id ? { ...s, color } : s)));
  }

  updateStopPosition(id: string, position: number): void {
    const clamped = clampStopPosition(position);
    this.stops.set(this.stops().map((s) => (s.id === id ? { ...s, position: clamped } : s)));
  }

  reverseStops(): void {
    this.stops.set(
      this.stops().map((s) => ({
        ...s,
        position: 100 - s.position,
      })),
    );
  }
}
