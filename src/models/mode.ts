import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * OPEN (all workspace contributors can edit new records) or RESTRICTED (only the creator + selected
 * subjects can edit; inheritance of edit access disabled)
 */
export const Mode = {
  Open: "OPEN",
  Restricted: "RESTRICTED",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
