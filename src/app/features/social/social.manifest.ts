import { FeatureEntry } from '../../shared/contracts/feature-manifest.contract';
import { SOCIAL_IMAGE_MAKER_FEATURE } from './social-image-maker/social-image-maker.definition';
import { SOCIAL_CHARACTER_COUNTER_FEATURE } from './social-character-counter/social-character-counter.definition';
import { CAPTION_FORMATTER_FEATURE } from './caption-formatter/caption-formatter.definition';
import { SOCIAL_IMAGE_RESIZER_FEATURE } from './social-image-resizer/social-image-resizer.definition';
import { INSTAGRAM_POST_IMAGE_FEATURE } from './instagram-post-image/instagram-post-image.definition';
import { INSTAGRAM_STORY_IMAGE_FEATURE } from './instagram-story-image/instagram-story-image.definition';
import { X_POST_IMAGE_FEATURE } from './x-post-image/x-post-image.definition';
import { X_HEADER_IMAGE_FEATURE } from './x-header-image/x-header-image.definition';
import { LINKEDIN_POST_IMAGE_FEATURE } from './linkedin-post-image/linkedin-post-image.definition';
import { LINKEDIN_BANNER_IMAGE_FEATURE } from './linkedin-banner-image/linkedin-banner-image.definition';
import { YOUTUBE_THUMBNAIL_IMAGE_FEATURE } from './youtube-thumbnail-image/youtube-thumbnail-image.definition';
import { YOUTUBE_BANNER_IMAGE_FEATURE } from './youtube-banner-image/youtube-banner-image.definition';
import { PROFILE_PICTURE_MAKER_FEATURE } from './profile-picture-maker/profile-picture-maker.definition';
import { LINE_BREAK_FORMATTER_FEATURE } from './line-break-formatter/line-break-formatter.definition';
import { HASHTAG_FORMATTER_FEATURE } from './hashtag-formatter/hashtag-formatter.definition';
import { THREAD_SPLITTER_FEATURE } from './thread-splitter/thread-splitter.definition';

export const SOCIAL_FEATURES: readonly FeatureEntry[] = [
  SOCIAL_IMAGE_MAKER_FEATURE,
  SOCIAL_CHARACTER_COUNTER_FEATURE,
  CAPTION_FORMATTER_FEATURE,
  SOCIAL_IMAGE_RESIZER_FEATURE,
  INSTAGRAM_POST_IMAGE_FEATURE,
  INSTAGRAM_STORY_IMAGE_FEATURE,
  X_POST_IMAGE_FEATURE,
  X_HEADER_IMAGE_FEATURE,
  LINKEDIN_POST_IMAGE_FEATURE,
  LINKEDIN_BANNER_IMAGE_FEATURE,
  YOUTUBE_THUMBNAIL_IMAGE_FEATURE,
  YOUTUBE_BANNER_IMAGE_FEATURE,
  PROFILE_PICTURE_MAKER_FEATURE,
  LINE_BREAK_FORMATTER_FEATURE,
  HASHTAG_FORMATTER_FEATURE,
  THREAD_SPLITTER_FEATURE,
];
