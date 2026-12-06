import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";
import { visualizationTypeSchema, type VisualizationType } from "./visualization-type.js";

/** Number-specific configuration options */
export type FieldNumberOptionsDtoFieldSnapshotDto = {
  /** Decimal places (0-4) */
  precision?: number;
  /** Whether negative values are allowed */
  allowNegatives?: boolean;
  /** Currency code (e.g. USD, EUR, GBP); only for currency fields */
  currency?: Currency;
  /** Display format: TEXT (default), PROGRESS_BAR, or PROGRESS_CIRCLE */
  visualizationType?: VisualizationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldNumberOptionsDtoFieldSnapshotDtoSchema: Schema<FieldNumberOptionsDtoFieldSnapshotDto> =
  s.object<FieldNumberOptionsDtoFieldSnapshotDto>(
    {
      precision: s.optional(s.int()),
      allowNegatives: s.optional(s.boolean()),
      currency: s.optional(s.lazy(() => currencySchema)),
      visualizationType: s.optional(s.lazy(() => visualizationTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
