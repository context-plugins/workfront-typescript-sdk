import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyFieldNumberOptionsSchema,
  type CurrencyFieldNumberOptions,
} from "./currency-field-number-options.js";
import {
  visualizationTypeFieldNumberOptionsSchema,
  type VisualizationTypeFieldNumberOptions,
} from "./visualization-type-field-number-options.js";

export type FieldNumberOptions = {
  precision?: number;
  allowNegatives?: boolean;
  currency?: CurrencyFieldNumberOptions;
  visualizationType?: VisualizationTypeFieldNumberOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldNumberOptionsSchema: Schema<FieldNumberOptions> = s.object<FieldNumberOptions>(
  {
    precision: s.optional(s.int()),
    allowNegatives: s.optional(s.boolean()),
    currency: s.optional(s.lazy(() => currencyFieldNumberOptionsSchema)),
    visualizationType: s.optional(s.lazy(() => visualizationTypeFieldNumberOptionsSchema)),
  },
  { additionalProperties: s.json() },
);
