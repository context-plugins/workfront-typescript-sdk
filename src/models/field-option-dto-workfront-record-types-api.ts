import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldOptionDtoWorkfrontRecordTypesApi = {
  name?: string;
  displayName?: string;
  color?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionDtoWorkfrontRecordTypesApiSchema: Schema<FieldOptionDtoWorkfrontRecordTypesApi> =
  s.object<FieldOptionDtoWorkfrontRecordTypesApi>(
    {
      name: s.optional(s.string()),
      displayName: s.optional(s.string()),
      color: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
