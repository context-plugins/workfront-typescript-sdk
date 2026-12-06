import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Group of records with common field values */
export type RecordGroupDto2 = {
  /** ID of the field used for grouping */
  fieldId?: string;
  /** Value of the grouping field */
  value?: unknown;
  /** List of record IDs in this group */
  recordIds?: string[];
  /** Count of records in this group */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordGroupDto2Schema: Schema<RecordGroupDto2> = s.object<RecordGroupDto2>(
  {
    fieldId: s.optional(s.string()),
    value: s.optional(s.unknown()),
    recordIds: s.optional(s.array(s.string())),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
