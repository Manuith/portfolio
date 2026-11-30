import type { TimelineEntry } from '../data/profile';

export function Timeline({ entries }: { entries: readonly TimelineEntry[] }) {
  return (
    <ul className="timeline" role="list">
      {entries.map(({ organization, title, period, detail }) => (
        <li key={[organization, title, period].join(':')}>
          <p className="timeline-period type-meta">{period}</p>
          <p className="timeline-organization">{organization}</p>
          <p className="timeline-detail">{title}</p>
          {detail && <p className="timeline-detail">{detail}</p>}
        </li>
      ))}
    </ul>
  );
}
