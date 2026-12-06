import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SelectedGroupColoring = {
  Default: "DEFAULT",
  Field: "FIELD",
} as const;
export type SelectedGroupColoring =
  | (typeof SelectedGroupColoring)[keyof typeof SelectedGroupColoring]
  | (string & {});

export const selectedGroupColoringSchema: EnumSchema<SelectedGroupColoring> =
  s.enumOf<SelectedGroupColoring>(SelectedGroupColoring);
