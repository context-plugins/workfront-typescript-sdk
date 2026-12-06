import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** User field options */
export type FieldUserOptionsDto = {
  /** Whether multiple users can be selected */
  multipleUsersAllowed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldUserOptionsDtoSchema: Schema<FieldUserOptionsDto> = s.object<FieldUserOptionsDto>(
  {
    multipleUsersAllowed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
