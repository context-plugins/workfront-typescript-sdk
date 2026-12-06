import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of the field. Subject to per-record-type quotas: max 20 PARAGRAPH (long text), max 20
 * FORMULA, max 30 REFERENCE.
 */
export const Type = {
  Text: "TEXT",
  Paragraph: "PARAGRAPH",
  Number: "NUMBER",
  Percentage: "PERCENTAGE",
  Currency: "CURRENCY",
  Date: "DATE",
  SingleSelect: "SINGLE_SELECT",
  MultiSelect: "MULTI_SELECT",
  Checkbox: "CHECKBOX",
  Reference: "REFERENCE",
  User: "USER",
  Formula: "FORMULA",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
