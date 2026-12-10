import { ChangeDetectionStrategy, Component, computed, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeCopyButton } from '@osmanjimenez/atralume/copy-button';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import { JAVASCRIPT_PLAYGROUND_DEFINITION } from './javascript-playground.definition';
import { buildJsConsoleSandbox } from './javascript-playground.logic';
@Component({
  selector: 'fx-javascript-playground',
  standalone: true,
  imports: [FormsModule, FeaturePageShellComponent, AtralumeButton, AtralumeCopyButton],
  templateUrl: './javascript-playground.component.html',
  styleUrl: './javascript-playground.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JavascriptPlaygroundComponent implements OnDestroy {
  readonly def = JAVASCRIPT_PLAYGROUND_DEFINITION;
  readonly code = signal('const nums = [1, 2, 3, 4, 5];\nconsole.log("Suma:", nums.reduce((a, b) => a + b, 0));');
  readonly srcdoc = signal('');
  readonly logs = signal<string[]>([]);
  readonly joinedLogs = computed(() => this.logs().join('\n'));
  private readonly onMsg = (ev: MessageEvent) => {
    if (ev.data && ev.data.type === 'fx-js-out' && Array.isArray(ev.data.lines)) this.logs.set(ev.data.lines);
  };
  constructor() { if (typeof window !== 'undefined') window.addEventListener('message', this.onMsg); }
  run() { this.logs.set([]); this.srcdoc.set(buildJsConsoleSandbox(this.code() + '\n// ' + Date.now())); }
  ngOnDestroy() { if (typeof window !== 'undefined') window.removeEventListener('message', this.onMsg); }
}
