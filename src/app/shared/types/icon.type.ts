import { ICON_MAP } from '../constants/icon-map';
import { createEnum } from '../utils/object.utils';

export const Icon = createEnum(ICON_MAP);

export type Icon = keyof typeof Icon;

export function isCustomIcon(value: unknown): value is Icon {
  return typeof value === 'string' && Object.hasOwn(Icon, value);
}
