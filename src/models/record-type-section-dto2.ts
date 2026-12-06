import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Section for organizing and grouping record types within a workspace. Sections are ordered by
 * their position in the array.
 */
export type RecordTypeSectionDto2 = {
  /** Display name of the record type section */
  displayName: string;
  /** List of record type IDs included in this section */
  recordTypeIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordTypeSectionDto2Properties: s.Shape<RecordTypeSectionDto2> = {
  displayName: s.string(),
  recordTypeIds: s.optional(s.array(s.string())),
};

export const recordTypeSectionDto2InternalSchema: Schema<RecordTypeSectionDto2> =
  s.object<RecordTypeSectionDto2>(recordTypeSectionDto2Properties, { additionalProperties: s.json() });

export const recordTypeSectionDto2Schema: Schema<RecordTypeSectionDto2> = s.lazySchema(() =>
  s.object<RecordTypeSectionDto2>(
    {
      ...recordTypeSectionDto2Properties,
      displayName: s.string().check(s.minLength(0), s.maxLength(256)),
    },
    { additionalProperties: s.json() },
  ),
);
