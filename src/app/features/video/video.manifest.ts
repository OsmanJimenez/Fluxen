import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { VIDEO_CONVERT_FEATURE } from './video-convert/video-convert.definition';
import { VIDEO_COMPRESS_FEATURE } from './video-compress/video-compress.definition';
import { VIDEO_FRAMES_FEATURE } from './video-frames/video-frames.definition';
import { VIDEO_TRIM_FEATURE } from './video-trim/video-trim.definition';
import { VIDEO_INSPECTOR_FEATURE } from './video-inspector/video-inspector.definition';
import { VIDEO_THUMBNAILS_FEATURE } from './video-thumbnails/video-thumbnails.definition';
import { VIDEO_TO_GIF_FEATURE } from './video-to-gif/video-to-gif.definition';
import { VIDEO_CROP_FEATURE } from './video-crop/video-crop.definition';
import { VIDEO_RESIZE_FEATURE } from './video-resize/video-resize.definition';
import { MUTE_VIDEO_FEATURE } from './mute-video/mute-video.definition';
import { GIF_MAKER_MEDIA_FEATURE } from './gif-maker-media/gif-maker-media.definition';
import { SCREEN_RECORDER_FEATURE } from './screen-recorder/screen-recorder.definition';
import { WEBCAM_RECORDER_FEATURE } from './webcam-recorder/webcam-recorder.definition';
import { FREQUENCY_SWEEP_FEATURE } from './frequency-sweep/frequency-sweep.definition';
import { BINAURAL_BEATS_FEATURE } from './binaural-beats/binaural-beats.definition';
import { DTMF_GENERATOR_FEATURE } from './dtmf-generator/dtmf-generator.definition';
import { VIDEO_ROTATE_FEATURE } from './video-rotate/video-rotate.definition';
import { VIDEO_SPEED_FEATURE } from './video-speed/video-speed.definition';

export const VIDEO_FEATURES: readonly FeatureEntry[] = [
  VIDEO_CONVERT_FEATURE,
  VIDEO_COMPRESS_FEATURE,
  VIDEO_FRAMES_FEATURE,
  VIDEO_TRIM_FEATURE,
  VIDEO_INSPECTOR_FEATURE,
  VIDEO_THUMBNAILS_FEATURE,
  VIDEO_TO_GIF_FEATURE,
  VIDEO_CROP_FEATURE,
  VIDEO_RESIZE_FEATURE,
  MUTE_VIDEO_FEATURE,
  GIF_MAKER_MEDIA_FEATURE,
  SCREEN_RECORDER_FEATURE,
  WEBCAM_RECORDER_FEATURE,
  FREQUENCY_SWEEP_FEATURE,
  BINAURAL_BEATS_FEATURE,
  DTMF_GENERATOR_FEATURE,
  VIDEO_ROTATE_FEATURE,
  VIDEO_SPEED_FEATURE,
];
