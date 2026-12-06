import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** User-specific configuration options */
export type FieldUserOptionsDtoFieldSnapshotDto = {
  /** Whether multiple users can be selected */
  multipleUsersAllowed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldUserOptionsDtoFieldSnapshotDtoSchema: Schema<FieldUserOptionsDtoFieldSnapshotDto> =
  s.object<FieldUserOptionsDtoFieldSnapshotDto>(
    {
      multipleUsersAllowed: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
