import { assetUrl } from '../assetUrl';
import type { ProjectImage } from '../data/projects';

export function ProjectMedia({
  image,
  loading = 'lazy',
}: {
  image: ProjectImage;
  loading?: 'eager' | 'lazy';
}) {
  return (
    <img
      className="project-media"
      data-kind={image.kind}
      src={assetUrl(image.src)}
      alt={image.alt}
      loading={loading}
      decoding="async"
    />
  );
}
