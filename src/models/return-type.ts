import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Return type of the formula */
export const ReturnType = {
  Date: "DATE",
  Datetime: "DATETIME",
  Number: "NUMBER",
  Percentage: "PERCENTAGE",
  Currency: "CURRENCY",
  Text: "TEXT",
  TextArray: "TEXT_ARRAY",
} as const;
export type ReturnType = (typeof ReturnType)[keyof typeof ReturnType] | (string & {});

export const returnTypeSchema: EnumSchema<ReturnType> = s.enumOf<ReturnType>(ReturnType);
