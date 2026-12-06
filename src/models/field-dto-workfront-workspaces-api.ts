import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDateOptionsDtoWorkfrontRecordTypesApiSchema,
  type FieldDateOptionsDtoWorkfrontRecordTypesApi,
} from "./field-date-options-dto-workfront-record-types-api.js";
import {
  fieldFormulaOptionsDtoWorkfrontRecordTypesApiSchema,
  type FieldFormulaOptionsDtoWorkfrontRecordTypesApi,
} from "./field-formula-options-dto-workfront-record-types-api.js";
import {
  fieldLookupOptionsDtoWorkfrontWorkspacesApiSchema,
  type FieldLookupOptionsDtoWorkfrontWorkspacesApi,
} from "./field-lookup-options-dto-workfront-workspaces-api.js";
import {
  fieldNumberOptionsDtoWorkfrontRecordTypesApiSchema,
  type FieldNumberOptionsDtoWorkfrontRecordTypesApi,
} from "./field-number-options-dto-workfront-record-types-api.js";
import {
  fieldOptionDtoWorkfrontRecordTypesApiSchema,
  type FieldOptionDtoWorkfrontRecordTypesApi,
} from "./field-option-dto-workfront-record-types-api.js";
import {
  fieldReferenceOptionsDtoWorkfrontRecordTypesApiSchema,
  type FieldReferenceOptionsDtoWorkfrontRecordTypesApi,
} from "./field-reference-options-dto-workfront-record-types-api.js";
import {
  fieldUserOptionsDtoWorkfrontRecordTypesApiSchema,
  type FieldUserOptionsDtoWorkfrontRecordTypesApi,
} from "./field-user-options-dto-workfront-record-types-api.js";

export type FieldDtoWorkfrontWorkspacesApi = {
  id?: string;
  createdBy?: string;
  createdAt?: string;
  updatedBy?: string;
  updatedAt?: string;
  customerId?: string;
  imsOrgId?: string;
  alias?: string;
  displayName?: string;
  type?: string;
  linkedField?: FieldDtoWorkfrontWorkspacesApi;
  description?: string;
  options?: FieldOptionDtoWorkfrontRecordTypesApi[];
  dateOptions?: FieldDateOptionsDtoWorkfrontRecordTypesApi;
  numberOptions?: FieldNumberOptionsDtoWorkfrontRecordTypesApi;
  referenceOptions?: FieldReferenceOptionsDtoWorkfrontRecordTypesApi;
  lookupOptions?: FieldLookupOptionsDtoWorkfrontWorkspacesApi;
  formulaOptions?: FieldFormulaOptionsDtoWorkfrontRecordTypesApi;
  userOptions?: FieldUserOptionsDtoWorkfrontRecordTypesApi;
  hasError?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDtoWorkfrontWorkspacesApiSchema: Schema<FieldDtoWorkfrontWorkspacesApi> =
  s.object<FieldDtoWorkfrontWorkspacesApi>(
    {
      id: s.optional(s.string()),
      createdBy: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      updatedBy: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      customerId: s.optional(s.string()),
      imsOrgId: s.optional(s.string()),
      alias: s.optional(s.string()),
      displayName: s.optional(s.string()),
      type: s.optional(s.string()),
      linkedField: s.optional(s.lazy(() => fieldDtoWorkfrontWorkspacesApiSchema)),
      description: s.optional(s.string()),
      options: s.optional(s.array(s.lazy(() => fieldOptionDtoWorkfrontRecordTypesApiSchema))),
      dateOptions: s.optional(s.lazy(() => fieldDateOptionsDtoWorkfrontRecordTypesApiSchema)),
      numberOptions: s.optional(s.lazy(() => fieldNumberOptionsDtoWorkfrontRecordTypesApiSchema)),
      referenceOptions: s.optional(s.lazy(() => fieldReferenceOptionsDtoWorkfrontRecordTypesApiSchema)),
      lookupOptions: s.optional(s.lazy(() => fieldLookupOptionsDtoWorkfrontWorkspacesApiSchema)),
      formulaOptions: s.optional(s.lazy(() => fieldFormulaOptionsDtoWorkfrontRecordTypesApiSchema)),
      userOptions: s.optional(s.lazy(() => fieldUserOptionsDtoWorkfrontRecordTypesApiSchema)),
      hasError: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
