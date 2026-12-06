import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleMemberGrantDtoSchema, type RoleMemberGrantDto } from "./role-member-grant-dto.js";
import { subjectTypeSchema, type SubjectType } from "./subject-type.js";

/** A subject and role to grant or update on a resource */
export type MemberGrantDto = {
  /** ID of the user, group, team, role, or company */
  subjectId: string;
  /** Type of the subject */
  subjectType: SubjectType;
  /** Role to assign to the subject */
  role: RoleMemberGrantDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const memberGrantDtoProperties: s.Shape<MemberGrantDto> = {
  subjectId: s.string(),
  subjectType: subjectTypeSchema,
  role: roleMemberGrantDtoSchema,
};

export const memberGrantDtoInternalSchema: Schema<MemberGrantDto> = s.object<MemberGrantDto>(
  memberGrantDtoProperties,
  { additionalProperties: s.json() },
);

export const memberGrantDtoSchema: Schema<MemberGrantDto> = s.lazySchema(() =>
  s.object<MemberGrantDto>(
    {
      ...memberGrantDtoProperties,
      subjectId: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
