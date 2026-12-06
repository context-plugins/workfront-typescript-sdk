import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cellValueDtoHistoryEntryDtoVariantSkothlSchema,
  type CellValueDtoHistoryEntryDtoVariantSkothl,
} from "./cell-value-dto-history-entry-dto-variant-skothl.js";
import {
  cellValueDtoHistoryEntryDtoSchema,
  type CellValueDtoHistoryEntryDto,
} from "./cell-value-dto-history-entry-dto.js";

/** A single record field change event */
export type HistoryEntryDto = {
  /** Unique identifier of this history entry */
  id?: string;
  /** ID of the record this change belongs to */
  recordId?: string;
  /** ID of the user who made the change */
  createdBy?: string;
  /** ISO-8601 timestamp of when the change occurred */
  createdAt?: string;
  /** ID of the field that changed */
  fieldId?: string;
  /** Field state before the change */
  before?: CellValueDtoHistoryEntryDto;
  /** Field state after the change */
  after?: CellValueDtoHistoryEntryDtoVariantSkothl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historyEntryDtoSchema: Schema<HistoryEntryDto> = s.object<HistoryEntryDto>(
  {
    id: s.optional(s.string()),
    recordId: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    fieldId: s.optional(s.string()),
    before: s.optional(s.lazy(() => cellValueDtoHistoryEntryDtoSchema)),
    after: s.optional(s.lazy(() => cellValueDtoHistoryEntryDtoVariantSkothlSchema)),
  },
  { additionalProperties: s.json() },
);
