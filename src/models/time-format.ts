import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Time format */
export const TimeFormat = {
  H12: "h12",
  H24: "h24",
} as const;
export type TimeFormat = (typeof TimeFormat)[keyof typeof TimeFormat] | (string & {});

export const timeFormatSchema: EnumSchema<TimeFormat> = s.enumOf<TimeFormat>(TimeFormat);
