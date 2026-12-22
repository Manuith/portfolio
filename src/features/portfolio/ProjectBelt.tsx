import { useEffect, useRef, useState } from 'react';
import { ProjectCard } from '../../components/ProjectCard';
import { projects, projectsByLanguage } from '../../data/projects';
import { useCopy, useLanguage } from '../../language';
import { projectHref } from '../projects/projectHref';

const motionPreference = '(prefers-reduced-motion: reduce)';
const pixelsPerSecond = 56;
const hoverPauseDelayMs = 1500;
const resumeDelayMs = 3000;

function cycleWidth(track: HTMLDivElement) {
  const copy = track.querySelector<HTMLElement>('[data-duplicate]');
  return copy
    ? copy.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft
    : 0;
}

export function ProjectBelt({ modalOpen }: { modalOpen: boolean }) {
  const copy = useCopy();
  const localizedProjects = projectsByLanguage[useLanguage()];
  const viewport = useRef<HTMLDivElement>(null);
  const hoverPauseAt = useRef(Infinity);
  const resumeAt = useRef(0);
  const automaticPosition = useRef<number | null>(null);
  const [overflow, setOverflow] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(motionPreference).matches,
  );

  useEffect(() => {
    const track = viewport.current;
    if (!track) return;
    const resize = new ResizeObserver(() => {
      const last = track.children[projects.length - 1] as HTMLElement;
      setOverflow(last.offsetLeft + last.offsetWidth > track.clientWidth);
    });
    resize.observe(track);
    const preference = window.matchMedia(motionPreference);
    const pauseForReducedMotion = () => {
      setReducedMotion(preference.matches);
    };
    preference.addEventListener('change', pauseForReducedMotion);
    return () => {
      resize.disconnect();
      preference.removeEventListener('change', pauseForReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !overflow || modalOpen) return;
    const track = viewport.current;
    if (!track) return;
    let frame = 0;
    let previousTime = 0;
    let remainingDistance = 0;
    resumeAt.current = performance.now() + resumeDelayMs;

    const advance = (time: number) => {
      frame = requestAnimationFrame(advance);
      const elapsed = previousTime ? Math.min(time - previousTime, 150) : 0;
      previousTime = time;
      if (
        time < resumeAt.current ||
        time >= hoverPauseAt.current ||
        track.matches(':focus-visible, :has(:focus-visible)')
      ) {
        return;
      }

      remainingDistance += (elapsed * pixelsPerSecond) / 1000;
      const step = Math.floor(remainingDistance);
      if (step < 1) return;
      remainingDistance -= step;
      const cycle = cycleWidth(track);
      if (!cycle) return;
      // The start of the repeated sequence is visually identical to the original.
      const target = (track.scrollLeft + step) % cycle;
      track.scrollLeft = target;
      automaticPosition.current = track.scrollLeft;
      remainingDistance += target - automaticPosition.current;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (entry?.isIntersecting) frame = requestAnimationFrame(advance);
    });
    visibility.observe(track);
    return () => {
      visibility.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [modalOpen, overflow, reducedMotion]);

  function delayMotion() {
    resumeAt.current = performance.now() + resumeDelayMs;
  }

  function stepByCard(step: -1 | 1) {
    const track = viewport.current;
    if (!track || !overflow) return;
    const cycle = cycleWidth(track);
    if (!cycle) return;
    const position = track.scrollLeft % cycle;
    const first = track.firstElementChild as HTMLElement;
    const stops = Array.from(
      Array.from(track.children).slice(0, projects.length),
      (card) => (card as HTMLElement).offsetLeft - first.offsetLeft,
    );
    const target =
      step > 0
        ? (stops.find((stop) => stop > position + 1) ?? 0)
        : (stops.reverse().find((stop) => stop < position - 1) ?? stops[0]!);

    delayMotion();
    track.scrollLeft = target;
  }

  return (
    <div className="project-belt">
      <div
        className="project-belt-viewport"
        id="project-belt"
        ref={viewport}
        role="group"
        aria-label={copy.projectCards}
        tabIndex={overflow ? 0 : undefined}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') {
            hoverPauseAt.current = performance.now() + hoverPauseDelayMs;
          }
        }}
        onPointerLeave={() => {
          if (performance.now() >= hoverPauseAt.current) delayMotion();
          hoverPauseAt.current = Infinity;
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) delayMotion();
        }}
        onPointerDown={delayMotion}
        onWheel={(event) => {
          if (event.deltaX || event.shiftKey) delayMotion();
        }}
        onScroll={(event) => {
          const track = event.currentTarget;
          if (track.scrollLeft === automaticPosition.current) return;
          delayMotion();

          const cycle = cycleWidth(track);
          if (cycle && track.scrollLeft >= cycle) {
            // Keep another set ahead of the gesture while preserving its offset.
            track.scrollLeft %= cycle;
          }
        }}
        onMouseDown={(event) => {
          if ((event.target as HTMLElement).closest('[data-duplicate]')) {
            event.preventDefault();
          }
        }}
        onClickCapture={(event) => {
          const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
            '[data-duplicate] a',
          );
          if (
            !link ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          const track = event.currentTarget;
          const original = Array.from(track.querySelectorAll('a')).find(
            (anchor) => anchor.href === link.href,
          );
          track.scrollLeft %= cycleWidth(track);
          original?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (
            overflow &&
            (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
          ) {
            event.preventDefault();
            stepByCard(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        {localizedProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            href={projectHref(project.slug)}
          />
        ))}
        {overflow &&
          [1, 2].flatMap((copy) =>
            localizedProjects.map((project) => (
              <ProjectCard
                key={copy + '-' + project.slug}
                project={project}
                href={projectHref(project.slug)}
                duplicate
              />
            )),
          )}
      </div>
      {overflow && (
        <div
          className="project-belt-controls"
          role="group"
          aria-label={copy.projectControls}
        >
          <button
            type="button"
            className="icon-button"
            aria-label={copy.previousProject}
            aria-controls="project-belt"
            onClick={() => stepByCard(-1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label={copy.nextProject}
            aria-controls="project-belt"
            onClick={() => stepByCard(1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
