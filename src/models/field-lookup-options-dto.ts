import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDtoFieldLookupOptionsDtoInternalSchema,
  fieldDtoFieldLookupOptionsDtoSchema,
  type FieldDtoFieldLookupOptionsDto,
} from "./field-dto-field-lookup-options-dto.js";

/** Lookup field options */
export type FieldLookupOptionsDto = {
  /** Reference field ID */
  referenceFieldId?: string;
  /** Rollup function (e.g., SUM, AVG, COUNT) */
  rollup?: string;
  /** Source field being looked up */
  sourceField?: FieldDtoFieldLookupOptionsDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fieldLookupOptionsDtoProperties: s.Shape<FieldLookupOptionsDto> = {
  referenceFieldId: s.optional(s.string()),
  rollup: s.optional(s.string()),
  sourceField: s.optional(s.lazy(() => fieldDtoFieldLookupOptionsDtoInternalSchema)),
};

export const fieldLookupOptionsDtoInternalSchema: Schema<FieldLookupOptionsDto> =
  s.object<FieldLookupOptionsDto>(fieldLookupOptionsDtoProperties, { additionalProperties: s.json() });

export const fieldLookupOptionsDtoSchema: Schema<FieldLookupOptionsDto> = s.lazySchema(() =>
  s.object<FieldLookupOptionsDto>(
    {
      ...fieldLookupOptionsDtoProperties,
      sourceField: s.optional(s.lazy(() => fieldDtoFieldLookupOptionsDtoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
