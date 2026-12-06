import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Logical operator to combine conditions */
export const FilterOperatorVariantZxbnio = {
  And: "AND",
  Or: "OR",
} as const;
export type FilterOperatorVariantZxbnio =
  | (typeof FilterOperatorVariantZxbnio)[keyof typeof FilterOperatorVariantZxbnio]
  | (string & {});

export const filterOperatorVariantZxbnioSchema: EnumSchema<FilterOperatorVariantZxbnio> =
  s.enumOf<FilterOperatorVariantZxbnio>(FilterOperatorVariantZxbnio);
