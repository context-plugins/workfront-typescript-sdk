import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DateFormatFieldDateOptions = {
  Locale: "locale",
  Standard: "standard",
  Friendly: "friendly",
  European: "european",
  Iso: "iso",
  Short: "short",
  Medium: "medium",
  Long: "long",
} as const;
export type DateFormatFieldDateOptions =
  | (typeof DateFormatFieldDateOptions)[keyof typeof DateFormatFieldDateOptions]
  | (string & {});

export const dateFormatFieldDateOptionsSchema: EnumSchema<DateFormatFieldDateOptions> =
  s.enumOf<DateFormatFieldDateOptions>(DateFormatFieldDateOptions);
