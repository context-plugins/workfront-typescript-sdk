import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AggregationFunction = {
  Sum: "SUM",
  Avg: "AVG",
  Min: "MIN",
  Max: "MAX",
} as const;
export type AggregationFunction =
  | (typeof AggregationFunction)[keyof typeof AggregationFunction]
  | (string & {});

export const aggregationFunctionSchema: EnumSchema<AggregationFunction> =
  s.enumOf<AggregationFunction>(AggregationFunction);
