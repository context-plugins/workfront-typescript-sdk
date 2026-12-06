import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDtoWorkfrontWorkspacesApiSchema,
  type FieldDtoWorkfrontWorkspacesApi,
} from "./field-dto-workfront-workspaces-api.js";

export type FieldLookupOptionsDtoWorkfrontWorkspacesApi = {
  referenceFieldId?: string;
  rollup?: string;
  sourceField?: FieldDtoWorkfrontWorkspacesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldLookupOptionsDtoWorkfrontWorkspacesApiSchema: Schema<FieldLookupOptionsDtoWorkfrontWorkspacesApi> =
  s.object<FieldLookupOptionsDtoWorkfrontWorkspacesApi>(
    {
      referenceFieldId: s.optional(s.string()),
      rollup: s.optional(s.string()),
      sourceField: s.optional(s.lazy(() => fieldDtoWorkfrontWorkspacesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
