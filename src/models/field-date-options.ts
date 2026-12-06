import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dateFormatFieldDateOptionsSchema,
  type DateFormatFieldDateOptions,
} from "./date-format-field-date-options.js";
import {
  timeFormatFieldDateOptionsSchema,
  type TimeFormatFieldDateOptions,
} from "./time-format-field-date-options.js";

export type FieldDateOptions = {
  dateFormat?: DateFormatFieldDateOptions;
  timeFormat?: TimeFormatFieldDateOptions;
  useSameTimezoneForAllCollaborators?: boolean;
  timezoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDateOptionsSchema: Schema<FieldDateOptions> = s.object<FieldDateOptions>(
  {
    dateFormat: s.optional(s.lazy(() => dateFormatFieldDateOptionsSchema)),
    timeFormat: s.optional(s.lazy(() => timeFormatFieldDateOptionsSchema)),
    useSameTimezoneForAllCollaborators: s.optional(s.boolean()),
    timezoneId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
