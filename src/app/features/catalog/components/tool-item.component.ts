import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeIconButton } from '@osmanjimenez/atralume/icon-button';
import { AtralumeTooltip } from '@osmanjimenez/atralume/tooltip';
import { ToolDefinition } from '../../../core/models/tool.model';
import { ToolRegistryService } from '../../../core/registries/tool-registry.service';
import { CatalogViewMode, PreferencesService } from '../../../core/storage/preferences.service';
import { formatToolFormatsBadge, resolveActionIcon } from '../catalog-discovery.model';

@Component({
  selector: 'fx-tool-item',
  standalone: true,
  imports: [RouterLink, AtralumeBadge, AtralumeIcon, AtralumeIconButton, AtralumeTooltip],
  templateUrl: './tool-item.component.html',
  styleUrl: './tool-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToolItemComponent {
  readonly registry = inject(ToolRegistryService);
  readonly preferences = inject(PreferencesService);

  readonly tool = input.required<ToolDefinition>();
  readonly mode = input<CatalogViewMode>('grid');
  readonly showCategory = input(true);

  readonly openTool = output<ToolDefinition>();

  readonly actionIcon = computed(() => resolveActionIcon(this.tool()));
  readonly formatBadge = computed(() => formatToolFormatsBadge(this.tool()));
  readonly categoryMeta = computed(() => this.registry.getCategoryMeta(this.tool().category));
  readonly isFavorite = computed(() => this.preferences.isFavorite(this.tool().id));

  onNavigate(): void {
    this.preferences.recordRecent(this.tool().id);
    this.openTool.emit(this.tool());
  }

  onToggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.preferences.toggleFavorite(this.tool().id);
  }
}
