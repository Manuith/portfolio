import { useId, useState } from 'react';
import { Modal } from '../../components/Modal';
import { ProjectMedia } from '../../components/ProjectMedia';
import type { ProjectImage } from '../../data/projects';

import { useCopy } from '../../language';

function GalleryControls({
  position,
  count,
  onCycle,
}: {
  position: number;
  count: number;
  onCycle: (direction: number) => void;
}) {
  const copy = useCopy();
  if (count < 2) return null;

  return (
    <div className="gallery-controls">
      <button
        type="button"
        className="icon-button"
        aria-label={copy.previousImage}
        onClick={() => onCycle(-1)}
      >
        <span aria-hidden="true">←</span>
      </button>
      <span className="type-meta gallery-position" role="status">
        <span className="sr-only">Image </span>
        {position} / {count}
      </span>
      <button
        type="button"
        className="icon-button"
        aria-label={copy.nextImage}
        onClick={() => onCycle(1)}
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

export function Gallery({
  images,
  projectName,
}: {
  images: readonly ProjectImage[];
  projectName: string;
}) {
  const copy = useCopy();
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialogTitleId = useId();
  const position = index % images.length;
  const image = images[position];
  if (!image) return null;

  const cycle = (direction: number) =>
    setIndex(
      (current) => (current + direction + images.length) % images.length,
    );

  return (
    <>
      <figure className="gallery">
        <button
          type="button"
          className="gallery-preview media-frame"
          onClick={(event) => {
            event.currentTarget.focus();
            setExpanded(true);
          }}
          aria-label={copy.fullImage + ' · ' + image.label}
          aria-haspopup="dialog"
        >
          <ProjectMedia image={image} loading="eager" />
          <span className="gallery-preview-label" aria-hidden="true">
            {copy.fullImage} ↗
          </span>
        </button>
        <figcaption className="gallery-caption">
          <div>
            <p className="gallery-caption-title">{image.label}</p>
            <p className="gallery-caption-note">{image.note}</p>
          </div>
          <GalleryControls
            position={position + 1}
            count={images.length}
            onCycle={cycle}
          />
        </figcaption>
      </figure>

      {expanded && (
        <Modal
          className="media-dialog"
          labelledBy={dialogTitleId}
          onClose={() => setExpanded(false)}
          onKeyDown={(event) => {
            if (
              images.length > 1 &&
              (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
            ) {
              event.preventDefault();
              cycle(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}
        >
          <div className="media-dialog-header">
            <h2 id={dialogTitleId} className="group-heading">
              {projectName}
              <span className="sr-only">{' · ' + image.label}</span>
            </h2>
            <button
              type="button"
              className="link-button"
              onClick={() => setExpanded(false)}
            >
              {copy.close} <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="media-dialog-image">
            <ProjectMedia image={image} loading="eager" />
          </div>
          <div className="gallery-caption">
            <div>
              <p className="gallery-caption-title">{image.label}</p>
              <p className="gallery-caption-note">{image.note}</p>
            </div>
            <GalleryControls
              position={position + 1}
              count={images.length}
              onCycle={cycle}
            />
          </div>
        </Modal>
      )}
    </>
  );
}
