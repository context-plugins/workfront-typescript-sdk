import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordSortingSchema, type RecordSorting } from "./record-sorting.js";

export type RecordSearchDto = {
  recordTypeId?: string;
  recordTypeAlias?: string;
  filters?: Record<string, unknown>;
  groupingFieldIds?: string[];
  sorting?: RecordSorting[];
  offset?: number;
  limit?: number;
  rowOrderViewId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordSearchDtoSchema: Schema<RecordSearchDto> = s.object<RecordSearchDto>(
  {
    recordTypeId: s.optional(s.string()),
    recordTypeAlias: s.optional(s.string()),
    filters: s.optional(s.record(s.string(), s.unknown())),
    groupingFieldIds: s.optional(s.array(s.string())),
    sorting: s.optional(s.array(s.lazy(() => recordSortingSchema))),
    offset: s.optional(s.int()),
    limit: s.optional(s.int()),
    rowOrderViewId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
