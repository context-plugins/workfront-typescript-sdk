import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Date format */
export const DateFormat = {
  Locale: "locale",
  Standard: "standard",
  Friendly: "friendly",
  European: "european",
  Iso: "iso",
  Short: "short",
  Medium: "medium",
  Long: "long",
} as const;
export type DateFormat = (typeof DateFormat)[keyof typeof DateFormat] | (string & {});

export const dateFormatSchema: EnumSchema<DateFormat> = s.enumOf<DateFormat>(DateFormat);
