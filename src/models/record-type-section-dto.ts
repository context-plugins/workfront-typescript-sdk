import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordTypeSectionDto = {
  name?: string;
  displayName?: string;
  recordTypeIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordTypeSectionDtoSchema: Schema<RecordTypeSectionDto> = s.object<RecordTypeSectionDto>(
  {
    name: s.optional(s.string()),
    displayName: s.optional(s.string()),
    recordTypeIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
