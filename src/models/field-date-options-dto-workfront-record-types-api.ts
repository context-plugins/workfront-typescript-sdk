import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dateFormatWorkfrontRecordTypesApiSchema,
  type DateFormatWorkfrontRecordTypesApi,
} from "./date-format-workfront-record-types-api.js";
import {
  timeFormatFieldDateOptionsSchema,
  type TimeFormatFieldDateOptions,
} from "./time-format-field-date-options.js";

export type FieldDateOptionsDtoWorkfrontRecordTypesApi = {
  dateFormat?: DateFormatWorkfrontRecordTypesApi;
  timeFormat?: TimeFormatFieldDateOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDateOptionsDtoWorkfrontRecordTypesApiSchema: Schema<FieldDateOptionsDtoWorkfrontRecordTypesApi> =
  s.object<FieldDateOptionsDtoWorkfrontRecordTypesApi>(
    {
      dateFormat: s.optional(s.lazy(() => dateFormatWorkfrontRecordTypesApiSchema)),
      timeFormat: s.optional(s.lazy(() => timeFormatFieldDateOptionsSchema)),
    },
    { additionalProperties: s.json() },
  );
