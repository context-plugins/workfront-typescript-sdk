import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Reference to a user with identifier and display name */
export type UserReferenceDto = {
  /** Unique identifier of the user */
  id?: string;
  /** Display name of the user */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userReferenceDtoSchema: Schema<UserReferenceDto> = s.object<UserReferenceDto>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
