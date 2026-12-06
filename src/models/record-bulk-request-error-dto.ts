import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request-level error affecting multiple items in a bulk operation. */
export type RecordBulkRequestErrorDto = {
  /** Machine-readable error code. */
  code?: string;
  /** Human-readable description of the request-level error. */
  message?: string;
  /** IDs of the items affected by this request-level error. */
  affectedIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordBulkRequestErrorDtoSchema: Schema<RecordBulkRequestErrorDto> =
  s.object<RecordBulkRequestErrorDto>(
    {
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      affectedIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
