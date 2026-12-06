import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorInfoCursorResponseFieldDtoSchema,
  type CursorInfoCursorResponseFieldDto,
} from "./cursor-info-cursor-response-field-dto.js";
import { fieldDtoInternalSchema, fieldDtoSchema, type FieldDto } from "./field-dto.js";

/** Cursor-paginated list of fields */
export type CursorResponseFieldDto = {
  /** List of fields in the current page */
  content?: FieldDto[];
  /** Cursor metadata for fetching subsequent pages */
  cursor?: CursorInfoCursorResponseFieldDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cursorResponseFieldDtoProperties: s.Shape<CursorResponseFieldDto> = {
  content: s.optional(s.array(s.lazy(() => fieldDtoInternalSchema))),
  cursor: s.optional(s.lazy(() => cursorInfoCursorResponseFieldDtoSchema)),
};

export const cursorResponseFieldDtoInternalSchema: Schema<CursorResponseFieldDto> =
  s.object<CursorResponseFieldDto>(cursorResponseFieldDtoProperties, { additionalProperties: s.json() });

export const cursorResponseFieldDtoSchema: Schema<CursorResponseFieldDto> = s.lazySchema(() =>
  s.object<CursorResponseFieldDto>(
    {
      ...cursorResponseFieldDtoProperties,
      content: s.optional(s.array(s.lazy(() => fieldDtoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
