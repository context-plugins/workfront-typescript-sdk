import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Attachment field options */
export type FieldAttachmentOptionsDto = {
  /** Whether to display attachment thumbnails */
  showThumbnail?: boolean;
  /** Whether to display attachment titles */
  showTitle?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldAttachmentOptionsDtoSchema: Schema<FieldAttachmentOptionsDto> =
  s.object<FieldAttachmentOptionsDto>(
    {
      showThumbnail: s.optional(s.boolean()),
      showTitle: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
