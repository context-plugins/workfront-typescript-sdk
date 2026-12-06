import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDateOptionsFieldFormulaOptionsDtoSchema,
  type FieldDateOptionsFieldFormulaOptionsDto,
} from "./field-date-options-field-formula-options-dto.js";
import {
  fieldNumberOptionsFieldFormulaOptionsDtoSchema,
  type FieldNumberOptionsFieldFormulaOptionsDto,
} from "./field-number-options-field-formula-options-dto.js";
import { returnTypeSchema, type ReturnType } from "./return-type.js";

/** Formula field options */
export type FieldFormulaOptionsDto = {
  /** Formula expression */
  formula?: string;
  /** Return type of the formula */
  returnType?: ReturnType;
  /** Number options for number-type formulas */
  numberOptions?: FieldNumberOptionsFieldFormulaOptionsDto;
  /** Date options for date-type formulas */
  dateOptions?: FieldDateOptionsFieldFormulaOptionsDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldFormulaOptionsDtoSchema: Schema<FieldFormulaOptionsDto> = s.object<FieldFormulaOptionsDto>(
  {
    formula: s.optional(s.string()),
    returnType: s.optional(s.lazy(() => returnTypeSchema)),
    numberOptions: s.optional(s.lazy(() => fieldNumberOptionsFieldFormulaOptionsDtoSchema)),
    dateOptions: s.optional(s.lazy(() => fieldDateOptionsFieldFormulaOptionsDtoSchema)),
  },
  { additionalProperties: s.json() },
);
