import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldReferenceLookupFieldDtoWorkfrontRecordTypesApi = {
  fieldId?: string;
  rollup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldReferenceLookupFieldDtoWorkfrontRecordTypesApiSchema: Schema<FieldReferenceLookupFieldDtoWorkfrontRecordTypesApi> =
  s.object<FieldReferenceLookupFieldDtoWorkfrontRecordTypesApi>(
    {
      fieldId: s.optional(s.string()),
      rollup: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
