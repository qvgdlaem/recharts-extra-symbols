import React from 'react';
import { SYMBOL_PATHS } from './symbolPaths';

export type ScSymbolProps = {
  /** Key from SYMBOL_PATHS, e.g. "sc-star-1" */
  id: string;
  /** Data-point x coordinate (passed automatically by Recharts) */
  cx: number;
  /** Data-point y coordinate (passed automatically by Recharts) */
  cy: number;
  /**
   * Diameter in pixels (equivalent to 2 × radius in Recharts native symbols).
   * Default: 18 (matches Recharts default r=9).
   */
  size?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
};

export function ScSymbol({
  id,
  cx,
  cy,
  size = 18,
  fill = 'currentColor',
  stroke = 'none',
  strokeWidth = 0,
}: ScSymbolProps): React.ReactElement | null {
  const sym = SYMBOL_PATHS[id];
  if (!sym) return null;

  const scale = (size * (sym.visualScale ?? 1)) / sym.extent;
  const [ox, oy] = sym.center;

  return (
    <g transform={`translate(${cx},${cy}) scale(${scale}) translate(${-ox},${-oy})`}>
      {sym.paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      ))}
    </g>
  );
}
