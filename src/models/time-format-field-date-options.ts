import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TimeFormatFieldDateOptions = {
  H12: "h12",
  H24: "h24",
} as const;
export type TimeFormatFieldDateOptions =
  | (typeof TimeFormatFieldDateOptions)[keyof typeof TimeFormatFieldDateOptions]
  | (string & {});

export const timeFormatFieldDateOptionsSchema: EnumSchema<TimeFormatFieldDateOptions> =
  s.enumOf<TimeFormatFieldDateOptions>(TimeFormatFieldDateOptions);
