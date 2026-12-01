import { assetUrl } from '../assetUrl';

export type IconName =
  | 'altium'
  | 'arduino'
  | 'circuit'
  | 'cpp'
  | 'csharp'
  | 'csv'
  | 'digital'
  | 'document'
  | 'excel'
  | 'git'
  | 'github'
  | 'htmlcss'
  | 'javascript'
  | 'kicad'
  | 'linkedin'
  | 'log'
  | 'ltspice'
  | 'mail'
  | 'matlab'
  | 'plot'
  | 'python'
  | 'react'
  | 'unity';

const sprite = assetUrl('assets/icons.svg');

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" aria-hidden="true" focusable="false">
      <use href={sprite + '#' + name} />
    </svg>
  );
}
