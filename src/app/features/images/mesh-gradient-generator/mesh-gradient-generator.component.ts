import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { triggerBlobDownload } from '../../../infrastructure/files/file-download';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { MESH_GRADIENT_GENERATOR_DEFINITION } from './mesh-gradient-generator.definition';
import {
  DEFAULT_MESH_NODES,
  MeshBlobNode,
  buildMeshCssCode,
  buildMeshCssValue,
  renderMeshPng,
} from './mesh-gradient-generator.logic';

@Component({
  selector: 'fx-feat-mesh-gradient-generator',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mesh-gradient-generator.component.html',
  styleUrl: './mesh-gradient-generator.component.scss',
})
export class MeshGradientGeneratorComponent {
  readonly definition = MESH_GRADIENT_GENERATOR_DEFINITION;

  readonly baseColor = signal('#0f172a');
  readonly nodes = signal<MeshBlobNode[]>([...DEFAULT_MESH_NODES]);
  readonly width = signal(1920);
  readonly height = signal(1080);

  readonly cssBg = computed(() =>
    buildMeshCssValue({ baseColor: this.baseColor(), nodes: this.nodes() }),
  );
  readonly cssCode = computed(() =>
    buildMeshCssCode({ baseColor: this.baseColor(), nodes: this.nodes() }),
  );

  updateNodeColor(idx: number, color: string): void {
    this.nodes.set(this.nodes().map((n, i) => (i === idx ? { ...n, color } : n)));
  }

  shufflePositions(): void {
    this.nodes.set(
      this.nodes().map((n) => ({
        ...n,
        xPct: Math.round(10 + Math.random() * 80),
        yPct: Math.round(10 + Math.random() * 80),
        radiusPct: Math.round(48 + Math.random() * 28),
      })),
    );
  }

  async downloadPng(): Promise<void> {
    const blob = await renderMeshPng(
      { baseColor: this.baseColor(), nodes: this.nodes() },
      this.width(),
      this.height(),
    );
    triggerBlobDownload(blob, `mesh-gradient-${this.width()}x${this.height()}.png`);
  }
}
