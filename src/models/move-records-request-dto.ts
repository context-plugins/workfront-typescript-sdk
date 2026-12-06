import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Move request specifying which records to move and where */
export type MoveRecordsRequestDto = {
  /** IDs of the records to move, in the order they should appear at the destination. */
  recordIds: string[];
  /**
   * Place the moved records immediately AFTER this record. Mutually exclusive with
   * putBeforeRecordId.
   */
  putAfterRecordId?: string;
  /**
   * Place the moved records immediately BEFORE this record. Mutually exclusive with
   * putAfterRecordId.
   */
  putBeforeRecordId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const moveRecordsRequestDtoProperties: s.Shape<MoveRecordsRequestDto> = {
  recordIds: s.array(s.string()),
  putAfterRecordId: s.optional(s.string()),
  putBeforeRecordId: s.optional(s.string()),
};

export const moveRecordsRequestDtoInternalSchema: Schema<MoveRecordsRequestDto> =
  s.object<MoveRecordsRequestDto>(moveRecordsRequestDtoProperties, { additionalProperties: s.json() });

export const moveRecordsRequestDtoSchema: Schema<MoveRecordsRequestDto> = s.lazySchema(() =>
  s.object<MoveRecordsRequestDto>(
    {
      ...moveRecordsRequestDtoProperties,
      recordIds: s.array(s.string().check(s.minLength(1))).check(s.minLength(0), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
