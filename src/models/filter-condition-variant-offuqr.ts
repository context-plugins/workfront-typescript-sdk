import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter condition to apply */
export const FilterConditionVariantOffuqr = {
  Contains: "CONTAINS",
  DoesNotContain: "DOES_NOT_CONTAIN",
  Is: "IS",
  IsNot: "IS_NOT",
  IsEmpty: "IS_EMPTY",
  IsNotEmpty: "IS_NOT_EMPTY",
  GreaterThan: "GREATER_THAN",
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  LessThan: "LESS_THAN",
  LessThanOrEqual: "LESS_THAN_OR_EQUAL",
  IsAfter: "IS_AFTER",
  IsBefore: "IS_BEFORE",
  IsBetween: "IS_BETWEEN",
  IsNotBetween: "IS_NOT_BETWEEN",
  IsAnyOf: "IS_ANY_OF",
  IsNoneOf: "IS_NONE_OF",
  HasAnyOf: "HAS_ANY_OF",
  HasAllOf: "HAS_ALL_OF",
  HasNoneOf: "HAS_NONE_OF",
  IsExactly: "IS_EXACTLY",
} as const;
export type FilterConditionVariantOffuqr =
  | (typeof FilterConditionVariantOffuqr)[keyof typeof FilterConditionVariantOffuqr]
  | (string & {});

export const filterConditionVariantOffuqrSchema: EnumSchema<FilterConditionVariantOffuqr> =
  s.enumOf<FilterConditionVariantOffuqr>(FilterConditionVariantOffuqr);
