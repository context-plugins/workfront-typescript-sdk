import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filterGroupDtoRecordSearchRequestDtoInternalSchema,
  filterGroupDtoRecordSearchRequestDtoSchema,
  type FilterGroupDtoRecordSearchRequestDto,
} from "./filter-group-dto-record-search-request-dto.js";
import { groupDtoInternalSchema, groupDtoSchema, type GroupDto } from "./group-dto.js";
import { sortDtoInternalSchema, sortDtoSchema, type SortDto } from "./sort-dto.js";

/** Search criteria including filters, sorting, and grouping */
export type RecordSearchRequestDto = {
  /** ID of the record type to search within */
  recordTypeId?: string;
  /** Alias of the record type to search within */
  recordTypeAlias?: string;
  /**
   * Filter criteria using the composite filter pattern. Supports recursive AND/OR nesting with
   * strongly-typed conditions.
   */
  filter?: FilterGroupDtoRecordSearchRequestDto;
  /** Sorting configuration for records */
  sort?: SortDto[];
  /** Grouping configuration for records */
  group?: GroupDto[];
  /** List of workspace IDs to scope the search to (for global record types) */
  scopeWorkspaceIds?: string[];
  /** ID of the global record type workspace field (for global record types) */
  globalRecordTypeWorkspaceFieldId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordSearchRequestDtoProperties: s.Shape<RecordSearchRequestDto> = {
  recordTypeId: s.optional(s.string()),
  recordTypeAlias: s.optional(s.string()),
  filter: s.optional(s.lazy(() => filterGroupDtoRecordSearchRequestDtoInternalSchema)),
  sort: s.optional(s.array(s.lazy(() => sortDtoInternalSchema))),
  group: s.optional(s.array(s.lazy(() => groupDtoInternalSchema))),
  scopeWorkspaceIds: s.optional(s.array(s.string())),
  globalRecordTypeWorkspaceFieldId: s.optional(s.string()),
};

export const recordSearchRequestDtoInternalSchema: Schema<RecordSearchRequestDto> =
  s.object<RecordSearchRequestDto>(recordSearchRequestDtoProperties, { additionalProperties: s.json() });

export const recordSearchRequestDtoSchema: Schema<RecordSearchRequestDto> = s.lazySchema(() =>
  s.object<RecordSearchRequestDto>(
    {
      ...recordSearchRequestDtoProperties,
      filter: s.optional(s.lazy(() => filterGroupDtoRecordSearchRequestDtoSchema)),
      sort: s.optional(s.array(s.lazy(() => sortDtoSchema))),
      group: s.optional(s.array(s.lazy(() => groupDtoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
