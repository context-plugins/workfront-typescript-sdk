import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the subject */
export const TypePermissionSubjectDto = {
  User: "USER",
  Group: "GROUP",
  Team: "TEAM",
  Role: "ROLE",
  Company: "COMPANY",
} as const;
export type TypePermissionSubjectDto =
  | (typeof TypePermissionSubjectDto)[keyof typeof TypePermissionSubjectDto]
  | (string & {});

export const typePermissionSubjectDtoSchema: EnumSchema<TypePermissionSubjectDto> =
  s.enumOf<TypePermissionSubjectDto>(TypePermissionSubjectDto);
