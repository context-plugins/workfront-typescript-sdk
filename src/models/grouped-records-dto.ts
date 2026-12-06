import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordDtoSchema, type RecordDto } from "./record-dto.js";
import { recordGroupDtoSchema, type RecordGroupDto } from "./record-group-dto.js";

export type GroupedRecordsDto = {
  records?: RecordDto[];
  groups?: RecordGroupDto[];
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupedRecordsDtoSchema: Schema<GroupedRecordsDto> = s.object<GroupedRecordsDto>(
  {
    records: s.optional(s.array(s.lazy(() => recordDtoSchema))),
    groups: s.optional(s.array(s.lazy(() => recordGroupDtoSchema))),
    totalCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
