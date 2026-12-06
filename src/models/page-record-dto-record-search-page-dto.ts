import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageableObjectSchema, type PageableObject } from "./pageable-object.js";
import { recordDto2InternalSchema, recordDto2Schema, type RecordDto2 } from "./record-dto2.js";
import { sortObjectSchema, type SortObject } from "./sort-object.js";

/** Paginated records matching the search criteria */
export type PageRecordDtoRecordSearchPageDto = {
  totalElements?: number;
  totalPages?: number;
  pageable?: PageableObject;
  first?: boolean;
  last?: boolean;
  size?: number;
  content?: RecordDto2[];
  number?: number;
  sort?: SortObject;
  numberOfElements?: number;
  empty?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pageRecordDtoRecordSearchPageDtoProperties: s.Shape<PageRecordDtoRecordSearchPageDto> = {
  totalElements: s.optional(s.int()),
  totalPages: s.optional(s.int()),
  pageable: s.optional(s.lazy(() => pageableObjectSchema)),
  first: s.optional(s.boolean()),
  last: s.optional(s.boolean()),
  size: s.optional(s.int()),
  content: s.optional(s.array(s.lazy(() => recordDto2InternalSchema))),
  number: s.optional(s.int()),
  sort: s.optional(s.lazy(() => sortObjectSchema)),
  numberOfElements: s.optional(s.int()),
  empty: s.optional(s.boolean()),
};

export const pageRecordDtoRecordSearchPageDtoInternalSchema: Schema<PageRecordDtoRecordSearchPageDto> =
  s.object<PageRecordDtoRecordSearchPageDto>(pageRecordDtoRecordSearchPageDtoProperties, {
    additionalProperties: s.json(),
  });

export const pageRecordDtoRecordSearchPageDtoSchema: Schema<PageRecordDtoRecordSearchPageDto> = s.lazySchema(
  () =>
    s.object<PageRecordDtoRecordSearchPageDto>(
      {
        ...pageRecordDtoRecordSearchPageDtoProperties,
        content: s.optional(s.array(s.lazy(() => recordDto2Schema))),
      },
      { additionalProperties: s.json() },
    ),
);
