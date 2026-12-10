import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { CSS_SHADOW_DEFINITION } from './css-shadow.definition';
import {
  SHADOW_PRESETS,
  ShadowLayer,
  ShadowPreset,
  buildBoxShadowCss,
  buildBoxShadowValue,
} from './css-shadow.logic';

@Component({
  selector: 'fx-feat-css-shadow',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './css-shadow.component.html',
  styleUrl: './css-shadow.component.scss',
})
export class CssShadowComponent {
  readonly definition = CSS_SHADOW_DEFINITION;
  readonly presets = SHADOW_PRESETS;

  private nextId = 3;
  readonly layers = signal<ShadowLayer[]>([
    { id: 'l1', x: 0, y: 1, blur: 2, spread: 0, color: '#0f172a', opacity: 0.06, inset: false },
    { id: 'l2', x: 0, y: 12, blur: 28, spread: -6, color: '#0f172a', opacity: 0.16, inset: false },
  ]);
  readonly activeLayerId = signal('l2');
  readonly cardBg = signal('#ffffff');
  readonly canvasBg = signal('#f1f5f9');

  readonly activeLayer = computed(
    () => this.layers().find((l) => l.id === this.activeLayerId()) ?? this.layers()[0] ?? null,
  );
  readonly shadowValue = computed(() => buildBoxShadowValue(this.layers()));
  readonly cssRule = computed(() => buildBoxShadowCss(this.layers()));

  applyPreset(preset: ShadowPreset): void {
    const created = preset.layers.map((l) => ({ ...l, id: `l${this.nextId++}` }));
    this.layers.set(created);
    if (created[0]) this.activeLayerId.set(created[0].id);
  }

  addLayer(): void {
    if (this.layers().length >= 6) return;
    const created: ShadowLayer = {
      id: `l${this.nextId++}`,
      x: 0,
      y: 16,
      blur: 32,
      spread: -8,
      color: '#0f172a',
      opacity: 0.14,
      inset: false,
    };
    this.layers.set([...this.layers(), created]);
    this.activeLayerId.set(created.id);
  }

  removeLayer(id: string): void {
    const next = this.layers().filter((l) => l.id !== id);
    if (next.length === 0) return;
    this.layers.set(next);
    if (this.activeLayerId() === id) {
      this.activeLayerId.set(next[0].id);
    }
  }

  patchActive<K extends keyof ShadowLayer>(key: K, value: ShadowLayer[K]): void {
    const id = this.activeLayer()?.id;
    if (!id) return;
    this.layers.set(this.layers().map((l) => (l.id === id ? { ...l, [key]: value } : l)));
  }
}
