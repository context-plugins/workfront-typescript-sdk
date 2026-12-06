import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Cursor metadata for fetching subsequent pages */
export type CursorInfoCursorResponseFieldDto = {
  /** Opaque cursor for fetching the next page. Absent when there are no more pages. */
  nextCursor?: string;
  /** Whether more items exist beyond this page */
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cursorInfoCursorResponseFieldDtoSchema: Schema<CursorInfoCursorResponseFieldDto> =
  s.object<CursorInfoCursorResponseFieldDto>(
    {
      nextCursor: s.optional(s.string()),
      hasMore: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
