import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Lookup field configuration for reference fields */
export type FieldReferenceLookupFieldDto = {
  /** Field ID to auto-create as a lookup from the linked record type */
  fieldId?: string;
  /** Optional aggregation function: sum, avg, min, max, or dist */
  rollup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldReferenceLookupFieldDtoSchema: Schema<FieldReferenceLookupFieldDto> =
  s.object<FieldReferenceLookupFieldDto>(
    {
      fieldId: s.optional(s.string()),
      rollup: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
