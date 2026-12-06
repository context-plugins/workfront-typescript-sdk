import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** External options for external references */
export type FieldReferenceExternalOptionsDtoFieldReferenceOptionsDto = {
  /** Connection name */
  connectionName?: string;
  /** Object name in the external system */
  objectName?: string;
  /** Connection-specific options */
  connectionOptions?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldReferenceExternalOptionsDtoFieldReferenceOptionsDtoSchema: Schema<FieldReferenceExternalOptionsDtoFieldReferenceOptionsDto> =
  s.object<FieldReferenceExternalOptionsDtoFieldReferenceOptionsDto>(
    {
      connectionName: s.optional(s.string()),
      objectName: s.optional(s.string()),
      connectionOptions: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
