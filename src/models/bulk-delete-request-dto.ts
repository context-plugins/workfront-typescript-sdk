import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** List of record IDs to delete */
export type BulkDeleteRequestDto = {
  /** List of record IDs to delete (max 100) */
  ids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bulkDeleteRequestDtoProperties: s.Shape<BulkDeleteRequestDto> = {
  ids: s.array(s.string()),
};

export const bulkDeleteRequestDtoInternalSchema: Schema<BulkDeleteRequestDto> =
  s.object<BulkDeleteRequestDto>(bulkDeleteRequestDtoProperties, { additionalProperties: s.json() });

export const bulkDeleteRequestDtoSchema: Schema<BulkDeleteRequestDto> = s.lazySchema(() =>
  s.object<BulkDeleteRequestDto>(
    {
      ...bulkDeleteRequestDtoProperties,
      ids: s.array(s.string()).check(s.minLength(0), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
