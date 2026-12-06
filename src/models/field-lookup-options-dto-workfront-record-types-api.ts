import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDtoWorkfrontRecordTypesApiSchema,
  type FieldDtoWorkfrontRecordTypesApi,
} from "./field-dto-workfront-record-types-api.js";

export type FieldLookupOptionsDtoWorkfrontRecordTypesApi = {
  referenceFieldId?: string;
  rollup?: string;
  sourceField?: FieldDtoWorkfrontRecordTypesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldLookupOptionsDtoWorkfrontRecordTypesApiSchema: Schema<FieldLookupOptionsDtoWorkfrontRecordTypesApi> =
  s.object<FieldLookupOptionsDtoWorkfrontRecordTypesApi>(
    {
      referenceFieldId: s.optional(s.string()),
      rollup: s.optional(s.string()),
      sourceField: s.optional(s.lazy(() => fieldDtoWorkfrontRecordTypesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
