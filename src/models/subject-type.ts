import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the subject */
export const SubjectType = {
  User: "user",
  Group: "group",
  Team: "team",
  Role: "role",
  Company: "company",
} as const;
export type SubjectType = (typeof SubjectType)[keyof typeof SubjectType] | (string & {});

export const subjectTypeSchema: EnumSchema<SubjectType> = s.enumOf<SubjectType>(SubjectType);
