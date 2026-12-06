import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pageRecordDtoRecordSearchPageDtoInternalSchema,
  pageRecordDtoRecordSearchPageDtoSchema,
  type PageRecordDtoRecordSearchPageDto,
} from "./page-record-dto-record-search-page-dto.js";
import { recordGroupDto2Schema, type RecordGroupDto2 } from "./record-group-dto2.js";

/** Paginated search response containing records and groups */
export type RecordSearchPageDto = {
  /** Paginated records matching the search criteria */
  records?: PageRecordDtoRecordSearchPageDto;
  /** List of record groups (if grouping was requested) */
  groups?: RecordGroupDto2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordSearchPageDtoProperties: s.Shape<RecordSearchPageDto> = {
  records: s.optional(s.lazy(() => pageRecordDtoRecordSearchPageDtoInternalSchema)),
  groups: s.optional(s.array(s.lazy(() => recordGroupDto2Schema))),
};

export const recordSearchPageDtoInternalSchema: Schema<RecordSearchPageDto> = s.object<RecordSearchPageDto>(
  recordSearchPageDtoProperties,
  { additionalProperties: s.json() },
);

export const recordSearchPageDtoSchema: Schema<RecordSearchPageDto> = s.lazySchema(() =>
  s.object<RecordSearchPageDto>(
    {
      ...recordSearchPageDtoProperties,
      records: s.optional(s.lazy(() => pageRecordDtoRecordSearchPageDtoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
