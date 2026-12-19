import React from 'react';

export type KayanIconName =
  | 'arrow-up-right'
  | 'check'
  | 'spark'
  | 'menu'
  | 'close'
  | 'chart'
  | 'store'
  | 'layers'
  | 'search'
  | 'sliders'
  | 'sun'
  | 'moon'
  | 'copy'
  | 'grid'
  | 'palette'
  | 'code'
  | 'shield'
  | 'globe'
  | 'bolt'
  | 'compass'
  | 'terminal'
  | 'layout'
  | 'wand'
  | 'bell';

const paths: Record<KayanIconName, string> = {
  'arrow-up-right': 'M6 18 18 6M9 6h9v9',
  check: 'm5 12.5 4.2 4.2L19 7',
  spark: 'm12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  chart: 'M5 19V10m7 9V5m7 14v-6',
  store: 'M4 10h16v10H4zM3 10l2-6h14l2 6M9 14h6',
  layers: 'm12 3 8 4-8 4-8-4 8-4Zm-8 8 8 4 8-4m-16 5 8 4 8-4',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3',
  sliders: 'M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4',
  moon: 'M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z',
  copy: 'M9 9h10v10H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  palette: 'M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a2 2 0 0 1 0-4h4.5A3.5 3.5 0 0 0 21 8.5 9 9 0 0 0 12 3ZM7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4m-5 2 2-12',
  shield: 'M12 3 5 6v5.5c0 4.6 3 8.1 7 9.5 4-1.4 7-4.9 7-9.5V6l-7-3Zm-2.5 9.2 1.8 1.8 3.7-3.8',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  bolt: 'M13 2 4.5 13h6.5L10 22l9.5-11H13l0-9Z',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.8-12.8-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z',
  terminal: 'm5 8 4 4-4 4m7 0h7',
  layout: 'M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm0 5h16M10 10v10',
  wand: 'M15 4V2m0 14v-2M8 9h2m10 0h2m-4.2-3.8 1.4-1.4M17.8 12.8l1.4 1.4M3 21l9-9m-2.2-5.8L11.2 4.8',
  bell: 'M18 15H6c1.2-1.2 2-3.2 2-5.5a4 4 0 1 1 8 0c0 2.3.8 4.3 2 5.5Zm-8 4a2 2 0 0 0 4 0',
};

export const KAYAN_ICON_NAMES = Object.keys(paths) as KayanIconName[];

export function KayanIcon({
  name,
  size = 20,
  strokeWidth = 1.8,
  label,
  className = '',
}: {
  name: KayanIconName;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}) {
  return (
    <svg
      className={`kayan-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={paths[name]} />
    </svg>
  );
}
