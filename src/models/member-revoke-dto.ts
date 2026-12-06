import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subjectTypeSchema, type SubjectType } from "./subject-type.js";

/** A subject to revoke permissions from */
export type MemberRevokeDto = {
  /** ID of the subject to revoke access from */
  subjectId: string;
  /** Type of the subject */
  subjectType: SubjectType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const memberRevokeDtoProperties: s.Shape<MemberRevokeDto> = {
  subjectId: s.string(),
  subjectType: subjectTypeSchema,
};

export const memberRevokeDtoInternalSchema: Schema<MemberRevokeDto> = s.object<MemberRevokeDto>(
  memberRevokeDtoProperties,
  { additionalProperties: s.json() },
);

export const memberRevokeDtoSchema: Schema<MemberRevokeDto> = s.lazySchema(() =>
  s.object<MemberRevokeDto>(
    {
      ...memberRevokeDtoProperties,
      subjectId: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
