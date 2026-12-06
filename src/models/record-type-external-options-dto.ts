import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordTypeExternalOptionsDto = {
  connectionName?: string;
  objectName?: string;
  fields?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordTypeExternalOptionsDtoSchema: Schema<RecordTypeExternalOptionsDto> =
  s.object<RecordTypeExternalOptionsDto>(
    {
      connectionName: s.optional(s.string()),
      objectName: s.optional(s.string()),
      fields: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
