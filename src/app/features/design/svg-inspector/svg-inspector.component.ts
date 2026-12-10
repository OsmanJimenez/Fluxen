import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { SVG_INSPECTOR_DEFINITION } from './svg-inspector.definition';
import { SAMPLE_INSPECT_SVG, inspectSvg } from './svg-inspector.logic';

@Component({
  selector: 'fx-feat-svg-inspector',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeCopyButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './svg-inspector.component.html',
  styleUrl: './svg-inspector.component.scss',
})
export class SvgInspectorComponent {
  readonly definition = SVG_INSPECTOR_DEFINITION;
  readonly sourceSvg = signal(SAMPLE_INSPECT_SVG);

  readonly reportState = computed(() => {
    try {
      return { data: inspectSvg(this.sourceSvg()), error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'SVG inválido.' };
    }
  });

  readonly report = computed(() => this.reportState().data);
  readonly errorMessage = computed(() => this.reportState().error);

  readonly jsonReport = computed(() => {
    const r = this.report();
    if (!r) return '';
    return JSON.stringify(
      {
        byteSize: r.byteSize,
        viewBox: r.viewBox,
        width: r.width,
        height: r.height,
        hasXmlns: r.hasXmlns,
        totalElements: r.totalElements,
        elementCounts: r.elementCounts,
        colors: r.colors,
        safetyStatus: r.safetyStatus,
        findings: r.findings,
      },
      null,
      2,
    );
  });

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.sourceSvg.set(await file.text());
    input.value = '';
  }
}
