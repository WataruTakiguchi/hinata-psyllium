import { COLOR_ORDER, PASTEL_BLUE } from "@/lib/colors";
import type { Color } from "@/data/members";

export const nextColor = (current: Color): Color => {
  const index = COLOR_ORDER.indexOf(current);
  if (index === -1) {
    return PASTEL_BLUE;
  }
  return COLOR_ORDER[(index + 1) % COLOR_ORDER.length];
};

export const prevColor = (current: Color): Color => {
  const index = COLOR_ORDER.indexOf(current);
  if (index === -1) {
    return PASTEL_BLUE;
  }
  return COLOR_ORDER[(index - 1 + COLOR_ORDER.length) % COLOR_ORDER.length];
};

export const setPastelBlue = (): Color => PASTEL_BLUE;
