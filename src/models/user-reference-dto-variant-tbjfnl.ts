import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** User who last updated this entity */
export type UserReferenceDtoVariantTbjfnl = {
  /** Unique identifier of the user */
  id?: string;
  /** Display name of the user */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userReferenceDtoVariantTbjfnlSchema: Schema<UserReferenceDtoVariantTbjfnl> =
  s.object<UserReferenceDtoVariantTbjfnl>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
