import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateFormatSchema, type DateFormat } from "./date-format.js";
import { timeFormatSchema, type TimeFormat } from "./time-format.js";

/** Date field options */
export type FieldDateOptionsDto = {
  /** Date format */
  dateFormat?: DateFormat;
  /** Time format */
  timeFormat?: TimeFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDateOptionsDtoSchema: Schema<FieldDateOptionsDto> = s.object<FieldDateOptionsDto>(
  {
    dateFormat: s.optional(s.lazy(() => dateFormatSchema)),
    timeFormat: s.optional(s.lazy(() => timeFormatSchema)),
  },
  { additionalProperties: s.json() },
);
