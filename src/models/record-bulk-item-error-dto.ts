import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Per-item error detail in a bulk record operation response. */
export type RecordBulkItemErrorDto = {
  /** Machine-readable error code. */
  code?: string;
  /** Human-readable explanation of this specific item failure. */
  message?: string;
  /** Optional structured context for this item failure. */
  details?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordBulkItemErrorDtoSchema: Schema<RecordBulkItemErrorDto> = s.object<RecordBulkItemErrorDto>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    details: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
