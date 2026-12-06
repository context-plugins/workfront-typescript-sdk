import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterColoringRule = {
  id?: string;
  color?: string;
  appliedFilters?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterColoringRuleSchema: Schema<FilterColoringRule> = s.object<FilterColoringRule>(
  {
    id: s.optional(s.string()),
    color: s.optional(s.string()),
    appliedFilters: s.optional(s.array(s.unknown())),
  },
  { additionalProperties: s.json() },
);
