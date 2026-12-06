import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Role to assign to the subject */
export const RoleMemberGrantDto = {
  Viewer: "viewer",
  Editor: "editor",
  Manager: "manager",
} as const;
export type RoleMemberGrantDto = (typeof RoleMemberGrantDto)[keyof typeof RoleMemberGrantDto] | (string & {});

export const roleMemberGrantDtoSchema: EnumSchema<RoleMemberGrantDto> =
  s.enumOf<RoleMemberGrantDto>(RoleMemberGrantDto);
