import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Selected = {
  RecordType: "RECORD_TYPE",
  Record: "RECORD",
  Field: "FIELD",
  Group: "GROUP",
  Filter: "FILTER",
  None: "NONE",
} as const;
export type Selected = (typeof Selected)[keyof typeof Selected] | (string & {});

export const selectedSchema: EnumSchema<Selected> = s.enumOf<Selected>(Selected);
