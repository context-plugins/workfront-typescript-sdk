import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterColoringRuleSchema, type FilterColoringRule } from "./filter-coloring-rule.js";
import { selectedSchema, type Selected } from "./selected.js";

export type RecordColoring = {
  selected?: Selected;
  fieldId?: string;
  highlightFullRow?: boolean;
  filterColoringRules?: FilterColoringRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordColoringSchema: Schema<RecordColoring> = s.object<RecordColoring>(
  {
    selected: s.optional(s.lazy(() => selectedSchema)),
    fieldId: s.optional(s.string()),
    highlightFullRow: s.optional(s.boolean()),
    filterColoringRules: s.optional(s.array(s.lazy(() => filterColoringRuleSchema))),
  },
  { additionalProperties: s.json() },
);
