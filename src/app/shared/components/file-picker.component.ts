import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { AtralumeIcon } from '@osmanjimenez/atralume/icon';
import { AtralumeIconButton } from '@osmanjimenez/atralume/icon-button';
import { AtralumeTooltip } from '@osmanjimenez/atralume/tooltip';
import { formatBytes } from '../../core/utilities/file-magic';

@Component({
  selector: 'fx-file-picker',
  standalone: true,
  imports: [AtralumeButton, AtralumeIconButton, AtralumeIcon, AtralumeTooltip],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="fx-picker"
      [class.is-dragging]="dragging()"
      [class.is-compact]="compact() && files().length > 0"
      (dragenter)="onDragEnter($event)"
      (dragover)="onDragOver($event)"
      (dragleave)="onDragLeave($event)"
      (drop)="onDrop($event)"
    >
      <input
        #nativeInput
        type="file"
        class="fx-sr-only"
        [attr.accept]="accept() || null"
        [multiple]="multiple()"
        (change)="onInputChange($event)"
      />

      <div class="fx-picker__zone">
        <div class="fx-picker__copy">
          <strong>{{ files().length === 0 ? emptyTitle() : filledTitle() }}</strong>
          <span>{{ hint() }}</span>
        </div>

        <button
          type="button"
          atrButton
          [appearance]="files().length === 0 ? 'filled' : 'outlined'"
          size="small"
          (click)="openPicker()"
        >
          {{ files().length === 0 ? buttonLabel() : addMoreLabel() }}
        </button>
      </div>

      @if (showList() && files().length > 0) {
        <ul class="fx-picker__list" aria-label="Archivos seleccionados">
          @for (file of files(); track file.name + file.size + $index) {
            <li class="fx-picker__item">
              <div class="fx-picker__item-meta">
                <strong class="fx-picker__item-name">{{ file.name }}</strong>
                <span class="fx-mono fx-picker__item-size">{{ formatSize(file.size) }}</span>
              </div>
              <button
                type="button"
                atrIconButton
                atrTooltip="Quitar archivo"
                [tooltipId]="'rm-file-' + $index"
                [attr.aria-label]="'Quitar ' + file.name"
                (click)="removeAt($index)"
              >
                <atr-icon name="fx-trash" />
              </button>
            </li>
          }
        </ul>
      } @else if (showList() && files().length === 0) {
        <p class="fx-picker__empty">Sin archivos seleccionados.</p>
      }
    </div>
  `,
  styles: `
    .fx-picker {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
      padding: 0.95rem;
      border-radius: var(--fx-radius-md);
      border: 1.5px dashed var(--fx-border-strong);
      background: var(--fx-bg-subtle);
      transition: border-color var(--fx-motion-fast) var(--fx-ease), background var(--fx-motion-fast) var(--fx-ease);

      &.is-dragging {
        border-color: var(--fx-accent);
        background: var(--fx-accent-soft);
      }

      &.is-compact {
        padding: 0.65rem 0.8rem;
      }
    }

    .fx-picker__zone {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .fx-picker__copy {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;

      strong {
        font-size: 0.9rem;
      }

      span {
        font-size: 0.8rem;
        color: var(--fx-text-muted);
      }
    }

    .fx-picker__list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      max-height: 220px;
      overflow-y: auto;
    }

    .fx-picker__item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: 0.42rem 0.6rem;
      border-radius: var(--fx-radius-sm);
      background: var(--fx-bg-elevated);
      border: 1px solid var(--fx-border);
    }

    .fx-picker__item-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .fx-picker__item-name {
      font-size: 0.84rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .fx-picker__item-size {
      font-size: 0.75rem;
      color: var(--fx-text-muted);
    }

    .fx-picker__empty {
      margin: 0;
      font-size: 0.8rem;
      color: var(--fx-text-subtle);
    }
  `,
})
export class FilePickerComponent {
  readonly files = input<readonly File[]>([]);
  readonly accept = input<string>('');
  readonly multiple = input<boolean>(true);
  readonly maxCount = input<number>(50);
  readonly append = input<boolean>(true);
  readonly compact = input<boolean>(false);
  readonly showList = input<boolean>(true);
  readonly emptyTitle = input<string>('Arrastra archivos aquí o selecciónalos');
  readonly filledTitle = input<string>('Archivos listos para procesar');
  readonly hint = input<string>('Procesamiento 100 % local en tu navegador.');
  readonly buttonLabel = input<string>('Seleccionar archivos');
  readonly addMoreLabel = input<string>('Añadir más archivos');

  readonly filesChange = output<readonly File[]>();

  private readonly nativeInput = viewChild.required<ElementRef<HTMLInputElement>>('nativeInput');
  readonly dragging = signal(false);
  private dragDepth = 0;

  readonly remaining = computed(() => Math.max(0, this.maxCount() - this.files().length));

  openPicker(): void {
    this.nativeInput().nativeElement.click();
  }

  onInputChange(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const incoming = inputEl.files ? Array.from(inputEl.files) : [];
    inputEl.value = '';
    if (incoming.length > 0) {
      this.applyIncoming(incoming);
    }
  }

  onDragEnter(event: DragEvent): void {
    event.preventDefault();
    this.dragDepth++;
    this.dragging.set(true);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy';
    }
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.dragDepth = Math.max(0, this.dragDepth - 1);
    if (this.dragDepth === 0) {
      this.dragging.set(false);
    }
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragDepth = 0;
    this.dragging.set(false);
    const incoming = event.dataTransfer?.files ? Array.from(event.dataTransfer.files) : [];
    if (incoming.length > 0) {
      this.applyIncoming(incoming);
    }
  }

  removeAt(index: number): void {
    const next = this.files().filter((_, idx) => idx !== index);
    this.filesChange.emit(next);
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  private applyIncoming(incoming: File[]): void {
    const base = this.multiple() && this.append() ? [...this.files()] : [];
    const combined = this.multiple() ? [...base, ...incoming] : [incoming[0]];
    this.filesChange.emit(combined.slice(0, this.maxCount()));
  }
}
