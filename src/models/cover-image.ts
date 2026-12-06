import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverImage = {
  url?: string;
  position?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverImageSchema: Schema<CoverImage> = s.object<CoverImage>(
  {
    url: s.optional(s.string()),
    position: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
