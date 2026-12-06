import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordBulkRequestErrorDtoSchema,
  type RecordBulkRequestErrorDto,
} from "./record-bulk-request-error-dto.js";
import {
  recordBulkResultItemDtoObjectInternalSchema,
  recordBulkResultItemDtoObjectSchema,
  type RecordBulkResultItemDtoObject,
} from "./record-bulk-result-item-dto-object.js";
import {
  statusRecordBulkResponseDtoSchema,
  type StatusRecordBulkResponseDto,
} from "./status-record-bulk-response-dto.js";

/** Response envelope for V2 bulk record operations. */
export type RecordBulkResponseDto = {
  /** Overall bulk operation status. */
  status?: StatusRecordBulkResponseDto;
  /** Number of input items submitted. */
  total?: number;
  /** Number of successful item results. */
  succeeded?: number;
  /** Number of failed item results. */
  failed?: number;
  /** Request correlation ID for tracing and support. */
  requestId?: string;
  /** Request-level errors affecting multiple items. */
  errors?: RecordBulkRequestErrorDto[];
  /** Per-item results in the same order as the input. */
  results?: RecordBulkResultItemDtoObject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordBulkResponseDtoProperties: s.Shape<RecordBulkResponseDto> = {
  status: s.optional(s.lazy(() => statusRecordBulkResponseDtoSchema)),
  total: s.optional(s.int()),
  succeeded: s.optional(s.int()),
  failed: s.optional(s.int()),
  requestId: s.optional(s.string()),
  errors: s.optional(s.array(s.lazy(() => recordBulkRequestErrorDtoSchema))),
  results: s.optional(s.array(s.lazy(() => recordBulkResultItemDtoObjectInternalSchema))),
};

export const recordBulkResponseDtoInternalSchema: Schema<RecordBulkResponseDto> =
  s.object<RecordBulkResponseDto>(recordBulkResponseDtoProperties, { additionalProperties: s.json() });

export const recordBulkResponseDtoSchema: Schema<RecordBulkResponseDto> = s.lazySchema(() =>
  s.object<RecordBulkResponseDto>(
    {
      ...recordBulkResponseDtoProperties,
      results: s.optional(s.array(s.lazy(() => recordBulkResultItemDtoObjectSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
