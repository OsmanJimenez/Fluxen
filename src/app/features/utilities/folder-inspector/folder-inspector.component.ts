import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { FOLDER_INSPECTOR_DEFINITION } from './folder-inspector.definition';
import { summarizeByExtension } from './folder-inspector.logic';
@Component({
  selector: 'fx-folder-inspector',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeCopyButton, FeaturePageShellComponent],
  templateUrl: './folder-inspector.component.html',
  styleUrl: './folder-inspector.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FolderInspectorComponent {
  readonly def = FOLDER_INSPECTOR_DEFINITION;
  readonly rows = signal<ReturnType<typeof summarizeByExtension>>([]);
  readonly total = signal(0);
  onFiles(ev: Event) {
    const files = Array.from((ev.target as HTMLInputElement).files ?? []);
    this.total.set(files.length);
    this.rows.set(summarizeByExtension(files.map((f) => ({ name: f.name, size: f.size }))));
  }
}
