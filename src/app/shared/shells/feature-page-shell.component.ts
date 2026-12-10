import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { ToolDefinition } from '../../core/models/tool.model';

@Component({
  selector: 'fx-feature-page-shell',
  standalone: true,
  imports: [RouterLink, AtralumeBadge, AtralumeIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fx-page fx-stack">
      @let t = definition();
      <header class="fx-stack" style="gap: 0.35rem;">
        <a routerLink="/" class="fx-back">
          <atr-icon name="fx-arrow-left" />
          <span>Todas las herramientas</span>
        </a>
        <div class="fx-row">
          <h1 style="margin:0;">{{ t.name }}</h1>
          <atr-badge
            [tone]="t.availability === 'blocked' ? 'warning' : t.fidelity === 'lossless' ? 'success' : t.fidelity === 'structural' ? 'warning' : 'info'"
            appearance="soft"
            size="small"
          >
            {{
              t.availability === 'blocked'
                ? 'Limitación técnica'
                : t.fidelity === 'lossless'
                  ? 'Sin pérdida adicional'
                  : t.fidelity === 'structural'
                    ? 'Estructural'
                    : 'Con pérdida'
            }}
          </atr-badge>
        </div>
        <p class="fx-muted">{{ t.description }}</p>
      </header>

      @if (t.availability === 'blocked') {
        <div class="fx-alert fx-alert--warning" role="alert">
          <strong>Limitación técnica documentada:</strong> {{ t.limitations[0] }}
        </div>
      }

      <ng-content />
    </div>
  `,
  styles: `
    .fx-back {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--fx-text-muted);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
      width: fit-content;
    }
    .fx-muted {
      color: var(--fx-text-muted);
      font-size: 0.86rem;
      margin: 0;
    }
  `,
})
export class FeaturePageShellComponent {
  readonly definition = input.required<ToolDefinition>();
}
