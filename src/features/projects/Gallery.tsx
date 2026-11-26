import { useState } from 'react';
import { Modal } from '../../components/Modal';
import type { ProjectImage } from '../../data/projects';
import { assetUrl } from '../navigation';
export function Gallery({
  images,
  projectName,
}: {
  images: readonly ProjectImage[];
  projectName: string;
}) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const image = images[index];
  if (!image) return null;
  const cycle = (direction: number) =>
    setIndex(
      (current) => (current + direction + images.length) % images.length,
    );
  return (
    <>
      <div className="project-image-shell">
        {images.length > 1 && (
          <button
            type="button"
            className="project-image-arrow left"
            onClick={() => cycle(-1)}
            aria-label="Previous project image"
          >
            <span className="project-image-arrow-icon" aria-hidden="true" />
          </button>
        )}
        <div className="project-image-viewport">
          <button
            type="button"
            className="project-image-open"
            onClick={(event) => {
              event.currentTarget.focus();
              setExpanded(true);
            }}
            aria-label={'Open full image: ' + image.label}
          >
            <img
              className={'project-image-media ' + image.fitClass}
              src={assetUrl(image.src)}
              alt={image.label}
            />
          </button>
        </div>
        {images.length > 1 && (
          <button
            type="button"
            className="project-image-arrow right"
            onClick={() => cycle(1)}
            aria-label="Next project image"
          >
            <span className="project-image-arrow-icon" aria-hidden="true" />
          </button>
        )}
        <span className="project-image-counter" aria-live="polite">
          {index + 1} / {images.length}
        </span>
      </div>
      <p className="project-image-note gallery-caption">{image.note}</p>
      {expanded && (
        <Modal
          className="image-lightbox active"
          labelledBy="image-dialog-title"
          closeOnSurface
          onClose={() => setExpanded(false)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              event.stopPropagation();
              cycle(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}
        >
          <h2 id="image-dialog-title" className="sr-only">
            {projectName} — {image.label}
          </h2>
          <button
            type="button"
            className="image-lightbox-close"
            aria-label="Close full image"
            onClick={() => setExpanded(false)}
          >
            ×
          </button>
          {images.length > 1 && (
            <button
              type="button"
              className="image-lightbox-nav image-lightbox-nav--prev"
              aria-label="Previous full image"
              onClick={() => cycle(-1)}
            >
              <span className="project-image-arrow-icon" aria-hidden="true" />
            </button>
          )}
          <figure className="image-lightbox-figure">
            <img
              className="image-lightbox-media"
              src={assetUrl(image.src)}
              alt={image.label}
            />
          </figure>
          {images.length > 1 && (
            <button
              type="button"
              className="image-lightbox-nav image-lightbox-nav--next"
              aria-label="Next full image"
              onClick={() => cycle(1)}
            >
              <span className="project-image-arrow-icon" aria-hidden="true" />
            </button>
          )}
        </Modal>
      )}
    </>
  );
}
