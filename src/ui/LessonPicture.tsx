import { imageUrl } from '../lesson/registry';
import type { LessonImage } from '../model/types';

/** A lesson picture: a small cut-out beside the text, or a large figure the width of its column. */
export function LessonPicture({ image }: { image?: LessonImage }) {
  if (!image) return null;
  return <img className={`lesson-image ${image.size}`} src={imageUrl(image.src)} alt={image.alt} loading="lazy" />;
}
