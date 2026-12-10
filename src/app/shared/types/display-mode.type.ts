import { DISPLAY_MAP } from '../constants/display-map';
import { createEnum } from '../utils/object.utils';

export const DisplayMode = createEnum({ ...DISPLAY_MAP, tv: 'tv' });

export type DisplayMode = keyof typeof DisplayMode;

export function isDisplayMode(value: unknown): value is DisplayMode {
  return typeof value === 'string' && Object.hasOwn(DisplayMode, value);
}
