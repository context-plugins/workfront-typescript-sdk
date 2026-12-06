import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SortObject = {
  sorted?: boolean;
  empty?: boolean;
  unsorted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortObjectSchema: Schema<SortObject> = s.object<SortObject>(
  {
    sorted: s.optional(s.boolean()),
    empty: s.optional(s.boolean()),
    unsorted: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
