import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { FeaturePageShellComponent } from '../../../shared/shells/feature-page-shell.component';
import {
  BatchImageProcessorFn,
  ImageBatchRunnerComponent,
} from '../../../shared/shells/image-batch-runner.component';
import { REMOVE_METADATA_DEFINITION } from './remove-metadata.definition';
import { stripImageMetadata } from './remove-metadata.logic';

@Component({
  selector: 'fx-feat-remove-metadata',
  standalone: true,
  imports: [AtralumeBadge, FeaturePageShellComponent, ImageBatchRunnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remove-metadata.component.html',
  styleUrl: './remove-metadata.component.scss',
})
export class RemoveMetadataComponent {
  readonly definition = REMOVE_METADATA_DEFINITION;
  readonly processor: BatchImageProcessorFn = (file) => stripImageMetadata(file);
}
