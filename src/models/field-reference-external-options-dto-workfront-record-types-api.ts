import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldReferenceExternalOptionsDtoWorkfrontRecordTypesApi = {
  connectionName?: string;
  objectName?: string;
  connectionOptions?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldReferenceExternalOptionsDtoWorkfrontRecordTypesApiSchema: Schema<FieldReferenceExternalOptionsDtoWorkfrontRecordTypesApi> =
  s.object<FieldReferenceExternalOptionsDtoWorkfrontRecordTypesApi>(
    {
      connectionName: s.optional(s.string()),
      objectName: s.optional(s.string()),
      connectionOptions: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
