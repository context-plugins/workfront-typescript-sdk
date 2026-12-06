import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** User who submitted the request */
export type RequesterDtoAccessRequestDto = {
  /** User's external identifier */
  id?: string;
  /** User's display name */
  name?: string;
  /** User's email address */
  email?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requesterDtoAccessRequestDtoSchema: Schema<RequesterDtoAccessRequestDto> =
  s.object<RequesterDtoAccessRequestDto>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      email: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
