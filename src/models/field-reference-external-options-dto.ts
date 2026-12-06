import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** External reference options for external connections */
export type FieldReferenceExternalOptionsDto = {
  /** Connection name */
  connectionName?: string;
  /** Object name in the external system */
  objectName?: string;
  /** Connection-specific options */
  connectionOptions?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldReferenceExternalOptionsDtoSchema: Schema<FieldReferenceExternalOptionsDto> =
  s.object<FieldReferenceExternalOptionsDto>(
    {
      connectionName: s.optional(s.string()),
      objectName: s.optional(s.string()),
      connectionOptions: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
