import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { TEXT_SHADOW_GENERATOR_DEFINITION } from './text-shadow-generator.definition';
import {
  TEXT_SHADOW_PRESETS,
  TextShadowLayer,
  TextShadowPreset,
  buildTextShadowCss,
  buildTextShadowValue,
} from './text-shadow-generator.logic';

@Component({
  selector: 'fx-feat-text-shadow-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-shadow-generator.component.html',
  styleUrl: './text-shadow-generator.component.scss',
})
export class TextShadowGeneratorComponent {
  readonly definition = TEXT_SHADOW_GENERATOR_DEFINITION;
  readonly presets = TEXT_SHADOW_PRESETS;

  private nextId = 2;
  readonly sampleText = signal('FLUXEN');
  readonly fontSizePx = signal(64);
  readonly textColor = signal('#0f172a');
  readonly bgColor = signal('#f8fafc');
  readonly layers = signal<TextShadowLayer[]>([
    { id: 't1', x: 0, y: 4, blur: 12, color: '#0f172a', opacity: 0.28 },
  ]);
  readonly activeId = signal('t1');

  readonly activeLayer = computed(
    () => this.layers().find((l) => l.id === this.activeId()) ?? this.layers()[0] ?? null,
  );
  readonly shadowValue = computed(() => buildTextShadowValue(this.layers()));
  readonly cssRule = computed(() => buildTextShadowCss(this.layers()));

  applyPreset(preset: TextShadowPreset): void {
    this.textColor.set(preset.textColor);
    this.bgColor.set(preset.bgColor);
    const created = preset.layers.map((l) => ({ ...l, id: `t${this.nextId++}` }));
    this.layers.set(created);
    if (created[0]) this.activeId.set(created[0].id);
  }

  addLayer(): void {
    if (this.layers().length >= 8) return;
    const last = this.layers()[this.layers().length - 1];
    const created: TextShadowLayer = {
      id: `t${this.nextId++}`,
      x: (last?.x ?? 0) + 2,
      y: (last?.y ?? 2) + 2,
      blur: last?.blur ?? 0,
      color: last?.color ?? '#0f172a',
      opacity: last?.opacity ?? 0.6,
    };
    this.layers.set([...this.layers(), created]);
    this.activeId.set(created.id);
  }

  removeLayer(id: string): void {
    const next = this.layers().filter((l) => l.id !== id);
    if (next.length === 0) return;
    this.layers.set(next);
    if (this.activeId() === id) this.activeId.set(next[0].id);
  }

  patchActive<K extends keyof TextShadowLayer>(key: K, value: TextShadowLayer[K]): void {
    const id = this.activeLayer()?.id;
    if (!id) return;
    this.layers.set(this.layers().map((l) => (l.id === id ? { ...l, [key]: value } : l)));
  }
}
