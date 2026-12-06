import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorInfoCursorResponseRecordTypeDtoSchema,
  type CursorInfoCursorResponseRecordTypeDto,
} from "./cursor-info-cursor-response-record-type-dto.js";
import {
  recordTypeBaseDtoInternalSchema,
  recordTypeBaseDtoSchema,
  type RecordTypeBaseDto,
} from "./record-type-base-dto.js";

/** Cursor-paginated list of record types */
export type CursorResponseRecordTypeDto = {
  /** List of record types in the current page */
  content?: RecordTypeBaseDto[];
  /** Cursor metadata for fetching subsequent pages */
  cursor?: CursorInfoCursorResponseRecordTypeDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cursorResponseRecordTypeDtoProperties: s.Shape<CursorResponseRecordTypeDto> = {
  content: s.optional(s.array(s.lazy(() => recordTypeBaseDtoInternalSchema))),
  cursor: s.optional(s.lazy(() => cursorInfoCursorResponseRecordTypeDtoSchema)),
};

export const cursorResponseRecordTypeDtoInternalSchema: Schema<CursorResponseRecordTypeDto> =
  s.object<CursorResponseRecordTypeDto>(cursorResponseRecordTypeDtoProperties, {
    additionalProperties: s.json(),
  });

export const cursorResponseRecordTypeDtoSchema: Schema<CursorResponseRecordTypeDto> = s.lazySchema(() =>
  s.object<CursorResponseRecordTypeDto>(
    {
      ...cursorResponseRecordTypeDtoProperties,
      content: s.optional(s.array(s.lazy(() => recordTypeBaseDtoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
