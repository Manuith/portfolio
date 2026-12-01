import { Icon, type IconName } from './Icon';

type Tag = string | { label: string; icon: IconName };

export function TagList({ items }: { items: readonly Tag[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="tag-list" role="list">
      {items.map((item) => {
        if (typeof item === 'string') return <li key={item}>{item}</li>;
        return (
          <li key={item.label}>
            <Icon name={item.icon} />
            {item.label}
          </li>
        );
      })}
    </ul>
  );
}
