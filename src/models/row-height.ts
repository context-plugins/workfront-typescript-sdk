import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Row height setting for table and calendar views */
export const RowHeight = {
  Short: "SHORT",
  Compact: "COMPACT",
  Medium: "MEDIUM",
  Tall: "TALL",
  FitContent: "FIT_CONTENT",
} as const;
export type RowHeight = (typeof RowHeight)[keyof typeof RowHeight] | (string & {});

export const rowHeightSchema: EnumSchema<RowHeight> = s.enumOf<RowHeight>(RowHeight);
