import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Cover image information for the record */
export type CoverImageDtoVariantJcipwo = {
  /** URL of the cover image */
  url?: string;
  /** Vertical position of the cover image */
  position?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverImageDtoVariantJcipwoSchema: Schema<CoverImageDtoVariantJcipwo> =
  s.object<CoverImageDtoVariantJcipwo>(
    {
      url: s.optional(s.string()),
      position: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
