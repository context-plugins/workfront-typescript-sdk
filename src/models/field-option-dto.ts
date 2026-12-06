import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Field option for single-select and multi-select fields */
export type FieldOptionDto = {
  /** Name identifier for the option */
  name?: unknown;
  /** Display name for the option */
  displayName?: string;
  /** Color code for the option */
  color?: string;
  /** Group ID for grouped options */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionDtoSchema: Schema<FieldOptionDto> = s.object<FieldOptionDto>(
  {
    name: s.optional(s.unknown()),
    displayName: s.optional(s.string()),
    color: s.optional(s.string()),
    groupId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
