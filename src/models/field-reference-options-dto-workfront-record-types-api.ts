import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldReferenceExternalOptionsDtoWorkfrontRecordTypesApiSchema,
  type FieldReferenceExternalOptionsDtoWorkfrontRecordTypesApi,
} from "./field-reference-external-options-dto-workfront-record-types-api.js";
import {
  fieldReferenceLookupFieldDtoWorkfrontRecordTypesApiSchema,
  type FieldReferenceLookupFieldDtoWorkfrontRecordTypesApi,
} from "./field-reference-lookup-field-dto-workfront-record-types-api.js";

export type FieldReferenceOptionsDtoWorkfrontRecordTypesApi = {
  multiple?: boolean;
  recordTypeId?: string;
  isExternal?: boolean;
  externalOptions?: FieldReferenceExternalOptionsDtoWorkfrontRecordTypesApi;
  filters?: Record<string, Record<string, unknown>>;
  lookupFields?: FieldReferenceLookupFieldDtoWorkfrontRecordTypesApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldReferenceOptionsDtoWorkfrontRecordTypesApiSchema: Schema<FieldReferenceOptionsDtoWorkfrontRecordTypesApi> =
  s.object<FieldReferenceOptionsDtoWorkfrontRecordTypesApi>(
    {
      multiple: s.optional(s.boolean()),
      recordTypeId: s.optional(s.string()),
      isExternal: s.optional(s.boolean()),
      externalOptions: s.optional(
        s.lazy(() => fieldReferenceExternalOptionsDtoWorkfrontRecordTypesApiSchema),
      ),
      filters: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      lookupFields: s.optional(
        s.array(s.lazy(() => fieldReferenceLookupFieldDtoWorkfrontRecordTypesApiSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
