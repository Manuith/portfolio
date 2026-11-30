import type { ReactNode } from 'react';

interface PageSectionProps {
  section: { id: string; title: string };
  children: ReactNode;
}

export function PageSection({
  section: { id, title },
  children,
}: PageSectionProps) {
  const headingId = id + '-heading';

  return (
    <section
      className="page-section"
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
    >
      <h2 id={headingId} className="section-heading">
        {title}
      </h2>
      {children}
    </section>
  );
}
