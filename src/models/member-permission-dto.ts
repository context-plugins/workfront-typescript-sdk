import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";
import { subjectTypeSchema, type SubjectType } from "./subject-type.js";

/** A subject (user, group, team, role, or company) with a role on a resource */
export type MemberPermissionDto = {
  /** ID of the subject */
  subjectId?: string;
  /** Type of the subject */
  subjectType?: SubjectType;
  /** Display name of the subject */
  name?: string;
  /** Avatar URL of the subject, if available */
  avatarUrl?: string;
  /** Role of the subject on this resource */
  role?: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberPermissionDtoSchema: Schema<MemberPermissionDto> = s.object<MemberPermissionDto>(
  {
    subjectId: s.optional(s.string()),
    subjectType: s.optional(s.lazy(() => subjectTypeSchema)),
    name: s.optional(s.string()),
    avatarUrl: s.optional(s.string()),
    role: s.optional(s.lazy(() => roleSchema)),
  },
  { additionalProperties: s.json() },
);
