import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Field metadata */
export type FieldMetadataDto = {
  /** Origin type of the field */
  originType?: string;
  /** Extended rollup information */
  extendedRollup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldMetadataDtoSchema: Schema<FieldMetadataDto> = s.object<FieldMetadataDto>(
  {
    originType: s.optional(s.string()),
    extendedRollup: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
