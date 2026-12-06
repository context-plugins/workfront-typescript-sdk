import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordGroupDto = {
  fieldId?: string;
  value?: Record<string, unknown>;
  recordIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordGroupDtoSchema: Schema<RecordGroupDto> = s.object<RecordGroupDto>(
  {
    fieldId: s.optional(s.string()),
    value: s.optional(s.record(s.string(), s.unknown())),
    recordIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
