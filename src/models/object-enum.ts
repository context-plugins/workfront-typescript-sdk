import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** External object type */
export const ObjectEnum = {
  Project: "PROJECT",
  Portfolio: "PORTFOLIO",
  Program: "PROGRAM",
  Company: "COMPANY",
  Group: "GROUP",
  Template: "TEMPLATE",
  Asset: "ASSET",
  Brand: "BRAND",
  OriginalRequest: "ORIGINAL_REQUEST",
} as const;
export type ObjectEnum = (typeof ObjectEnum)[keyof typeof ObjectEnum] | (string & {});

export const objectEnumSchema: EnumSchema<ObjectEnum> = s.enumOf<ObjectEnum>(ObjectEnum);
