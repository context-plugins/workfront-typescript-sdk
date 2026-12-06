import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ObjectWorkfrontRecordsApi = {
  Project: "PROJECT",
  Portfolio: "PORTFOLIO",
  Program: "PROGRAM",
  Company: "COMPANY",
  Group: "GROUP",
  Asset: "ASSET",
} as const;
export type ObjectWorkfrontRecordsApi =
  | (typeof ObjectWorkfrontRecordsApi)[keyof typeof ObjectWorkfrontRecordsApi]
  | (string & {});

export const objectWorkfrontRecordsApiSchema: EnumSchema<ObjectWorkfrontRecordsApi> =
  s.enumOf<ObjectWorkfrontRecordsApi>(ObjectWorkfrontRecordsApi);
