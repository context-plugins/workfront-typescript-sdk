import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationFunctionSchema, type AggregationFunction } from "./aggregation-function.js";

export type ColumnMetadata = {
  width?: number;
  fieldId?: string;
  visibility?: boolean;
  aggregationFunction?: AggregationFunction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnMetadataSchema: Schema<ColumnMetadata> = s.object<ColumnMetadata>(
  {
    width: s.optional(s.int()),
    fieldId: s.optional(s.string()),
    visibility: s.optional(s.boolean()),
    aggregationFunction: s.optional(s.lazy(() => aggregationFunctionSchema)),
  },
  { additionalProperties: s.json() },
);
