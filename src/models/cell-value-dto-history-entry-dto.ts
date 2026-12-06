import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldSnapshotDtoCellValueDtoSchema,
  type FieldSnapshotDtoCellValueDto,
} from "./field-snapshot-dto-cell-value-dto.js";

/** Field state before the change */
export type CellValueDtoHistoryEntryDto = {
  /** The stored value of the field at the time of the change */
  value?: unknown;
  /** Snapshot of the field metadata at the time of the change */
  fieldSnapshot?: FieldSnapshotDtoCellValueDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cellValueDtoHistoryEntryDtoSchema: Schema<CellValueDtoHistoryEntryDto> =
  s.object<CellValueDtoHistoryEntryDto>(
    {
      value: s.optional(s.unknown()),
      fieldSnapshot: s.optional(s.lazy(() => fieldSnapshotDtoCellValueDtoSchema)),
    },
    { additionalProperties: s.json() },
  );
