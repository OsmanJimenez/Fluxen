import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { VIDEO_EXTRACT_AUDIO_FEATURE } from './video-extract-audio/video-extract-audio.definition';
import { AUDIO_CONVERT_FEATURE } from './audio-convert/audio-convert.definition';
import { AUDIO_INSPECTOR_FEATURE } from './audio-inspector/audio-inspector.definition';
import { AUDIO_TRIMMER_FEATURE } from './audio-trimmer/audio-trimmer.definition';
import { AUDIO_WAVEFORM_FEATURE } from './audio-waveform/audio-waveform.definition';
import { AUDIO_SPECTROGRAM_FEATURE } from './audio-spectrogram/audio-spectrogram.definition';
import { AUDIO_VOLUME_FEATURE } from './audio-volume/audio-volume.definition';
import { AUDIO_FADE_FEATURE } from './audio-fade/audio-fade.definition';
import { VOICE_RECORDER_FEATURE } from './voice-recorder/voice-recorder.definition';
import { AUDIO_SPEED_FEATURE } from './audio-speed/audio-speed.definition';
import { AUDIO_TEMPO_FEATURE } from './audio-tempo/audio-tempo.definition';
import { AUDIO_PITCH_FEATURE } from './audio-pitch/audio-pitch.definition';
import { REVERSE_AUDIO_FEATURE } from './reverse-audio/reverse-audio.definition';
import { NORMALIZE_AUDIO_FEATURE } from './normalize-audio/normalize-audio.definition';
import { REMOVE_SILENCE_FEATURE } from './remove-silence/remove-silence.definition';
import { STEREO_TO_MONO_FEATURE } from './stereo-to-mono/stereo-to-mono.definition';
import { AUDIO_JOINER_FEATURE } from './audio-joiner/audio-joiner.definition';

export const AUDIO_FEATURES: readonly FeatureEntry[] = [
  VIDEO_EXTRACT_AUDIO_FEATURE,
  AUDIO_CONVERT_FEATURE,
  AUDIO_INSPECTOR_FEATURE,
  AUDIO_TRIMMER_FEATURE,
  AUDIO_WAVEFORM_FEATURE,
  AUDIO_SPECTROGRAM_FEATURE,
  AUDIO_VOLUME_FEATURE,
  AUDIO_FADE_FEATURE,
  VOICE_RECORDER_FEATURE,
  AUDIO_SPEED_FEATURE,
  AUDIO_TEMPO_FEATURE,
  AUDIO_PITCH_FEATURE,
  REVERSE_AUDIO_FEATURE,
  NORMALIZE_AUDIO_FEATURE,
  REMOVE_SILENCE_FEATURE,
  STEREO_TO_MONO_FEATURE,
  AUDIO_JOINER_FEATURE,
];
