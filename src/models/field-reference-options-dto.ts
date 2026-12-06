import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDtoFieldReferenceOptionsDtoInternalSchema,
  fieldDtoFieldReferenceOptionsDtoSchema,
  type FieldDtoFieldReferenceOptionsDto,
} from "./field-dto-field-reference-options-dto.js";
import {
  fieldReferenceExternalOptionsDtoFieldReferenceOptionsDtoSchema,
  type FieldReferenceExternalOptionsDtoFieldReferenceOptionsDto,
} from "./field-reference-external-options-dto-field-reference-options-dto.js";
import {
  fieldReferenceLookupFieldDtoSchema,
  type FieldReferenceLookupFieldDto,
} from "./field-reference-lookup-field-dto.js";

/** Reference field options */
export type FieldReferenceOptionsDto = {
  /** Whether multiple records can be selected */
  multiple?: boolean;
  /** Whether to show thumbnail */
  showThumbnail?: boolean;
  /** Whether to show title */
  showTitle?: boolean;
  /** Whether to show color */
  showColor?: boolean;
  /** Referenced record type ID */
  recordTypeId?: string;
  /** Whether the reference is external */
  isExternal?: boolean;
  /** Whether to create a back reference */
  createBackReference?: boolean;
  /** Back reference field */
  backField?: FieldDtoFieldReferenceOptionsDto;
  /** External options for external references */
  externalOptions?: FieldReferenceExternalOptionsDtoFieldReferenceOptionsDto;
  /** Filters for the reference field */
  filters?: Record<string, unknown>;
  /** Lookup fields for the reference */
  lookupFields?: FieldReferenceLookupFieldDto[];
  /** Scope workspace IDs for global record types */
  scopeWorkspaceIds?: string[];
  /** Global record type workspace field ID */
  globalRecordTypeWorkspaceFieldId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fieldReferenceOptionsDtoProperties: s.Shape<FieldReferenceOptionsDto> = {
  multiple: s.optional(s.boolean()),
  showThumbnail: s.optional(s.boolean()),
  showTitle: s.optional(s.boolean()),
  showColor: s.optional(s.boolean()),
  recordTypeId: s.optional(s.string()),
  isExternal: s.optional(s.boolean()),
  createBackReference: s.optional(s.boolean()),
  backField: s.optional(s.lazy(() => fieldDtoFieldReferenceOptionsDtoInternalSchema)),
  externalOptions: s.optional(s.lazy(() => fieldReferenceExternalOptionsDtoFieldReferenceOptionsDtoSchema)),
  filters: s.optional(s.record(s.string(), s.unknown())),
  lookupFields: s.optional(s.array(s.lazy(() => fieldReferenceLookupFieldDtoSchema))),
  scopeWorkspaceIds: s.optional(s.array(s.string())),
  globalRecordTypeWorkspaceFieldId: s.optional(s.string()),
};

export const fieldReferenceOptionsDtoInternalSchema: Schema<FieldReferenceOptionsDto> =
  s.object<FieldReferenceOptionsDto>(fieldReferenceOptionsDtoProperties, { additionalProperties: s.json() });

export const fieldReferenceOptionsDtoSchema: Schema<FieldReferenceOptionsDto> = s.lazySchema(() =>
  s.object<FieldReferenceOptionsDto>(
    {
      ...fieldReferenceOptionsDtoProperties,
      backField: s.optional(s.lazy(() => fieldDtoFieldReferenceOptionsDtoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
