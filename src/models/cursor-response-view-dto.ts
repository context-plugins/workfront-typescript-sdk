import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorInfoCursorResponseViewDtoSchema,
  type CursorInfoCursorResponseViewDto,
} from "./cursor-info-cursor-response-view-dto.js";
import { viewDtoInternalSchema, viewDtoSchema, type ViewDto } from "./view-dto.js";

/** Cursor-paginated list of views */
export type CursorResponseViewDto = {
  /** List of views in the current page */
  content?: ViewDto[];
  /** Cursor metadata for fetching subsequent pages */
  cursor?: CursorInfoCursorResponseViewDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cursorResponseViewDtoProperties: s.Shape<CursorResponseViewDto> = {
  content: s.optional(s.array(s.lazy(() => viewDtoInternalSchema))),
  cursor: s.optional(s.lazy(() => cursorInfoCursorResponseViewDtoSchema)),
};

export const cursorResponseViewDtoInternalSchema: Schema<CursorResponseViewDto> =
  s.object<CursorResponseViewDto>(cursorResponseViewDtoProperties, { additionalProperties: s.json() });

export const cursorResponseViewDtoSchema: Schema<CursorResponseViewDto> = s.lazySchema(() =>
  s.object<CursorResponseViewDto>(
    {
      ...cursorResponseViewDtoProperties,
      content: s.optional(s.array(s.lazy(() => viewDtoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
