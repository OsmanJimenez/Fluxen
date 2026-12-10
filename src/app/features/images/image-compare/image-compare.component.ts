import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { IMAGE_COMPARE_DEFINITION } from './image-compare.definition';
import { generateDiffImage } from './image-compare.logic';

@Component({
  selector: 'fx-feat-image-compare',
  standalone: true,
  imports: [FormsModule, AtralumeBadge, AtralumeButton, FeaturePageShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image-compare.component.html',
  styleUrl: './image-compare.component.scss',
})
export class ImageCompareComponent implements OnDestroy {
  readonly definition = IMAGE_COMPARE_DEFINITION;

  readonly fileA = signal<File | null>(null);
  readonly fileB = signal<File | null>(null);
  readonly urlA = signal<string | null>(null);
  readonly urlB = signal<string | null>(null);
  readonly diffUrl = signal<string | null>(null);
  readonly diffPercent = signal<number | null>(null);

  readonly mode = signal<'slider' | 'side' | 'diff'>('slider');
  readonly splitPct = signal(50);
  readonly errorMessage = signal<string | null>(null);

  async onFileSelected(slot: 'a' | 'b', event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (slot === 'a') {
      if (this.urlA()) URL.revokeObjectURL(this.urlA()!);
      this.fileA.set(file);
      this.urlA.set(URL.createObjectURL(file));
    } else {
      if (this.urlB()) URL.revokeObjectURL(this.urlB()!);
      this.fileB.set(file);
      this.urlB.set(URL.createObjectURL(file));
    }
    input.value = '';
    if (this.fileA() && this.fileB()) {
      await this.computeDiff();
    }
  }

  async computeDiff(): Promise<void> {
    const a = this.fileA();
    const b = this.fileB();
    if (!a || !b) return;
    this.errorMessage.set(null);
    try {
      const res = await generateDiffImage(a, b);
      if (this.diffUrl()) URL.revokeObjectURL(this.diffUrl()!);
      this.diffUrl.set(URL.createObjectURL(res.blob));
      this.diffPercent.set(res.diffPercent);
    } catch (err) {
      this.errorMessage.set(err instanceof Error ? err.message : 'Error al calcular diferencia.');
    }
  }

  ngOnDestroy(): void {
    if (this.urlA()) URL.revokeObjectURL(this.urlA()!);
    if (this.urlB()) URL.revokeObjectURL(this.urlB()!);
    if (this.diffUrl()) URL.revokeObjectURL(this.diffUrl()!);
  }
}
