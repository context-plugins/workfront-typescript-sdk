import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorInfoCursorResponseHistoryEntryDtoSchema,
  type CursorInfoCursorResponseHistoryEntryDto,
} from "./cursor-info-cursor-response-history-entry-dto.js";
import { historyEntryDtoSchema, type HistoryEntryDto } from "./history-entry-dto.js";

/** Cursor-paginated list of history entries */
export type CursorResponseHistoryEntryDto = {
  /** List of history entries in the current page */
  content?: HistoryEntryDto[];
  /** Cursor metadata for fetching subsequent pages */
  cursor?: CursorInfoCursorResponseHistoryEntryDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cursorResponseHistoryEntryDtoSchema: Schema<CursorResponseHistoryEntryDto> =
  s.object<CursorResponseHistoryEntryDto>(
    {
      content: s.optional(s.array(s.lazy(() => historyEntryDtoSchema))),
      cursor: s.optional(s.lazy(() => cursorInfoCursorResponseHistoryEntryDtoSchema)),
    },
    { additionalProperties: s.json() },
  );
