import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DateFormatWorkfrontRecordTypesApi = {
  Locale: "locale",
  Standard: "standard",
  Friendly: "friendly",
  European: "european",
  Iso: "iso",
} as const;
export type DateFormatWorkfrontRecordTypesApi =
  | (typeof DateFormatWorkfrontRecordTypesApi)[keyof typeof DateFormatWorkfrontRecordTypesApi]
  | (string & {});

export const dateFormatWorkfrontRecordTypesApiSchema: EnumSchema<DateFormatWorkfrontRecordTypesApi> =
  s.enumOf<DateFormatWorkfrontRecordTypesApi>(DateFormatWorkfrontRecordTypesApi);
