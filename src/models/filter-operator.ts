import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Logical operator for combining filter conditions */
export const FilterOperator = {
  And: "AND",
  Or: "OR",
} as const;
export type FilterOperator = (typeof FilterOperator)[keyof typeof FilterOperator] | (string & {});

export const filterOperatorSchema: EnumSchema<FilterOperator> = s.enumOf<FilterOperator>(FilterOperator);
