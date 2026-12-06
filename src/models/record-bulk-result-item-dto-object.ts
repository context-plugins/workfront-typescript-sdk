import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordBulkItemErrorDtoRecordBulkResultItemDtoObjectSchema,
  type RecordBulkItemErrorDtoRecordBulkResultItemDtoObject,
} from "./record-bulk-item-error-dto-record-bulk-result-item-dto-object.js";
import {
  recordDto2RecordBulkResultItemDtoObjectInternalSchema,
  recordDto2RecordBulkResultItemDtoObjectSchema,
  type RecordDto2RecordBulkResultItemDtoObject,
} from "./record-dto2-record-bulk-result-item-dto-object.js";
import { statusSchema, type Status } from "./status.js";

/** Result for one input item in a bulk record operation. */
export type RecordBulkResultItemDtoObject = {
  /** Zero-based index of the input item. */
  requestIndex?: number;
  /** Record ID for this item when available. */
  id?: string;
  /** Per-item operation status. */
  status?: Status;
  /** Error payload. Present only when status is error. */
  error?: RecordBulkItemErrorDtoRecordBulkResultItemDtoObject;
  /** Record payload. Present on successful create, update, and patch items. */
  record?: RecordDto2RecordBulkResultItemDtoObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordBulkResultItemDtoObjectProperties: s.Shape<RecordBulkResultItemDtoObject> = {
  requestIndex: s.optional(s.int()),
  id: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusSchema)),
  error: s.optional(s.lazy(() => recordBulkItemErrorDtoRecordBulkResultItemDtoObjectSchema)),
  record: s.optional(s.lazy(() => recordDto2RecordBulkResultItemDtoObjectInternalSchema)),
};

export const recordBulkResultItemDtoObjectInternalSchema: Schema<RecordBulkResultItemDtoObject> =
  s.object<RecordBulkResultItemDtoObject>(recordBulkResultItemDtoObjectProperties, {
    additionalProperties: s.json(),
  });

export const recordBulkResultItemDtoObjectSchema: Schema<RecordBulkResultItemDtoObject> = s.lazySchema(() =>
  s.object<RecordBulkResultItemDtoObject>(
    {
      ...recordBulkResultItemDtoObjectProperties,
      record: s.optional(s.lazy(() => recordDto2RecordBulkResultItemDtoObjectSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
