import { ChangeDetectionStrategy, Component, OnDestroy, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtralumeBadge } from '@osmanjimenez/atralume/badge';
import { AtralumeButton } from '@osmanjimenez/atralume/button';
import { ToolDefinition } from '../../core/models/tool.model';

@Component({
  selector: 'fx-audio-synth-recorder-workspace',
  standalone: true,
  imports: [FormsModule, AtralumeButton, AtralumeBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="fx-card fx-stack">
      @if (isTimerTool()) {
        <div class="fx-timer-display fx-mono">{{ formattedClock() }}</div>
        <div class="fx-row">
          <button type="button" atrButton appearance="filled" (click)="toggleTimer()">
            {{ timerRunning() ? 'Pausar' : 'Iniciar' }}
          </button>
          <button type="button" atrButton appearance="outlined" (click)="resetTimer()">Reiniciar</button>
          @if (tool().operationId === 'pomodoro-timer') {
            <atr-badge tone="primary" appearance="soft">Sesión Pomodoro 25 min</atr-badge>
          }
        </div>
      } @else if (tool().archetype === 'recorder') {
        <div class="fx-alert fx-alert--info">
          Los permisos de cámara, micrófono o pantalla solo se solicitan al presionar «Iniciar captura». Todo se guarda localmente en tu dispositivo.
        </div>
        <div class="fx-row">
          <button type="button" atrButton appearance="filled" [disabled]="recording()" (click)="startRecording()">
            {{ recording() ? 'Grabando localmente...' : 'Iniciar captura' }}
          </button>
          <button type="button" atrButton appearance="outlined" [disabled]="!recording()" (click)="stopRecording()">
            Detener y guardar
          </button>
        </div>
        @if (statusMessage()) {
          <p class="fx-muted">{{ statusMessage() }}</p>
        }
        @if (recordedUrl()) {
          <div class="fx-stack">
            @if (tool().operationId === 'voice-recorder') {
              <audio controls [src]="recordedUrl()!"></audio>
            } @else {
              <video controls [src]="recordedUrl()!" style="max-width: 100%; border-radius: 10px;"></video>
            }
            <a [href]="recordedUrl()!" [download]="tool().id + '.webm'" atrButton appearance="outlined" size="small">
              Descargar grabación (.webm)
            </a>
          </div>
        }
      } @else {
        <div class="fx-row">
          <label class="fx-field">
            <span>Frecuencia ({{ frequency() }} Hz)</span>
            <input type="range" min="60" max="2000" [ngModel]="frequency()" (ngModelChange)="frequency.set(+$event); updateFreq()" />
          </label>
          <label class="fx-field">
            <span>Forma de onda</span>
            <select class="fx-input" [ngModel]="waveType()" (ngModelChange)="waveType.set($event)">
              <option value="sine">Senoidal (Sine)</option>
              <option value="square">Cuadrada (Square)</option>
              <option value="triangle">Triangular (Triangle)</option>
              <option value="sawtooth">Diente de sierra</option>
            </select>
          </label>
        </div>
        <div class="fx-row">
          <button type="button" atrButton appearance="filled" (click)="toggleSynth()">
            {{ synthPlaying() ? 'Detener sonido' : 'Reproducir señal' }}
          </button>
        </div>
      }
    </section>
  `,
  styles: `
    .fx-timer-display { font-size: clamp(2.2rem, 6vw, 4rem); font-weight: 800; color: var(--fx-accent); letter-spacing: 0.04em; }
    .fx-field { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.84rem; font-weight: 600; color: var(--fx-text-muted); }
    .fx-input { padding: 0.45rem 0.65rem; border-radius: var(--fx-radius-sm); border: 1px solid var(--fx-border); background: var(--fx-bg-subtle); color: var(--fx-text); }
    .fx-muted { color: var(--fx-text-muted); font-size: 0.85rem; margin: 0; }
  `,
})
export class AudioSynthRecorderWorkspaceComponent implements OnDestroy {
  readonly tool = input.required<ToolDefinition>();

  readonly frequency = signal(440);
  readonly waveType = signal<OscillatorType>('sine');
  readonly synthPlaying = signal(false);

  readonly timerRunning = signal(false);
  readonly elapsedSec = signal(0);
  private timerHandle: ReturnType<typeof setInterval> | null = null;
  private audioCtx: AudioContext | null = null;
  private oscNode: OscillatorNode | null = null;

  readonly recording = signal(false);
  readonly statusMessage = signal('');
  readonly recordedUrl = signal<string | null>(null);
  private mediaRecorder: MediaRecorder | null = null;
  private mediaStream: MediaStream | null = null;

  readonly isTimerTool = computed(() =>
    ['stopwatch', 'timer', 'pomodoro-timer', 'countdown-timer'].includes(this.tool().operationId)
  );

  readonly formattedClock = computed(() => {
    const isCountdown = this.tool().operationId !== 'stopwatch';
    const base = this.tool().operationId === 'pomodoro-timer' ? 1500 : 300;
    const total = isCountdown ? Math.max(0, base - this.elapsedSec()) : this.elapsedSec();
    const mm = String(Math.floor(total / 60)).padStart(2, '0');
    const ss = String(total % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  });

  toggleTimer(): void {
    if (this.timerRunning()) {
      if (this.timerHandle) clearInterval(this.timerHandle);
      this.timerHandle = null;
      this.timerRunning.set(false);
    } else {
      this.timerRunning.set(true);
      this.timerHandle = setInterval(() => this.elapsedSec.update((v) => v + 1), 1000);
    }
  }

  resetTimer(): void {
    if (this.timerHandle) clearInterval(this.timerHandle);
    this.timerHandle = null;
    this.timerRunning.set(false);
    this.elapsedSec.set(0);
  }

  toggleSynth(): void {
    if (this.synthPlaying()) {
      this.stopSynth();
      return;
    }
    if (typeof AudioContext === 'undefined') return;
    this.audioCtx = new AudioContext();
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = this.waveType();
    osc.frequency.value = this.frequency();
    gain.gain.value = 0.2;
    osc.connect(gain).connect(this.audioCtx.destination);
    osc.start();
    this.oscNode = osc;
    this.synthPlaying.set(true);
  }

  updateFreq(): void {
    if (this.oscNode) this.oscNode.frequency.value = this.frequency();
  }

  private stopSynth(): void {
    try {
      this.oscNode?.stop();
      void this.audioCtx?.close();
    } catch { /* ignore */ }
    this.oscNode = null;
    this.audioCtx = null;
    this.synthPlaying.set(false);
  }

  async startRecording(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices) {
      this.statusMessage.set('Tu navegador no soporta captura multimedia en este contexto.');
      return;
    }
    try {
      const op = this.tool().operationId;
      this.mediaStream =
        op === 'screen-recorder'
          ? await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
          : op === 'voice-recorder'
            ? await navigator.mediaDevices.getUserMedia({ audio: true })
            : await navigator.mediaDevices.getUserMedia({ video: true, audio: true });

      const chunks: Blob[] = [];
      this.mediaRecorder = new MediaRecorder(this.mediaStream);
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      this.mediaRecorder.onstop = () => {
        const prev = this.recordedUrl();
        if (prev) URL.revokeObjectURL(prev);
        const blob = new Blob(chunks, { type: op === 'voice-recorder' ? 'audio/webm' : 'video/webm' });
        this.recordedUrl.set(URL.createObjectURL(blob));
        this.statusMessage.set(`Captura completada (${Math.round(blob.size / 1024)} KB).`);
      };
      this.mediaRecorder.start();
      this.recording.set(true);
      this.statusMessage.set('Capturando localmente...');
    } catch (err) {
      this.statusMessage.set(err instanceof Error ? err.message : 'Permiso denegado o dispositivo no disponible.');
    }
  }

  stopRecording(): void {
    this.mediaRecorder?.stop();
    this.mediaStream?.getTracks().forEach((t) => t.stop());
    this.recording.set(false);
  }

  ngOnDestroy(): void {
    this.resetTimer();
    this.stopSynth();
    this.stopRecording();
    const url = this.recordedUrl();
    if (url) URL.revokeObjectURL(url);
  }
}
