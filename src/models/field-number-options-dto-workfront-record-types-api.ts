import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyFieldNumberOptionsSchema,
  type CurrencyFieldNumberOptions,
} from "./currency-field-number-options.js";

export type FieldNumberOptionsDtoWorkfrontRecordTypesApi = {
  precision?: number;
  allowNegatives?: boolean;
  currency?: CurrencyFieldNumberOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldNumberOptionsDtoWorkfrontRecordTypesApiSchema: Schema<FieldNumberOptionsDtoWorkfrontRecordTypesApi> =
  s.object<FieldNumberOptionsDtoWorkfrontRecordTypesApi>(
    {
      precision: s.optional(s.int()),
      allowNegatives: s.optional(s.boolean()),
      currency: s.optional(s.lazy(() => currencyFieldNumberOptionsSchema)),
    },
    { additionalProperties: s.json() },
  );
