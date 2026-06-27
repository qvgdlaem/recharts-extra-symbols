export { ScSymbol } from './ScSymbol';
export type { ScSymbolProps } from './ScSymbol';
export { SYMBOL_PATHS } from './symbolPaths';
export type { SymbolDef, SymbolPath } from './symbolPaths';

/** All available symbol keys, sorted by visual distinctiveness. */
export const SYMBOL_KEYS = [
  'sc-triangle-1',
  'sc-diamond-1',
  'sc-pentagon-1',
  'sc-hexagon-1',
  'sc-parallelogram-1',
  'sc-plus-1',
  'sc-squircle-1',
  'sc-bowtie-1',
  'sc-heart-1',
  'sc-teardrop-1',
  'sc-leaf-1',
  'sc-star-1',
  'sc-star-2',
  'sc-star-3',
  'sc-star-4',
  'sc-asterisk-1',
  'sc-asterisk-2',
  'sc-snowflake-1',
  'sc-atom-1',
  'sc-gear-1',
  'sc-xcross-1',
  'sc-knot-1',
  'sc-trefoil-1',
  'sc-compass-1',
  'sc-pinwheel-1',
  'sc-petal-1',
  'sc-petal-2',
  'sc-petal-3',
  'sc-flower-1',
  'sc-molecule-1',
  'sc-quatrefoil-1',
  'sc-clover-1',
  'sc-circles-1',
] as const;

export type SymbolKey = typeof SYMBOL_KEYS[number];
