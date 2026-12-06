import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typePermissionSubjectDtoSchema,
  type TypePermissionSubjectDto,
} from "./type-permission-subject-dto.js";

/** A subject (user/group/team/role/company) granted explicit edit access in a RESTRICTED rule */
export type PermissionSubjectDto = {
  /** Identifier of the subject */
  id: string;
  /** Type of the subject */
  type: TypePermissionSubjectDto;
  /** Display name of the subject, resolved from Redrock at read time */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const permissionSubjectDtoProperties: s.Shape<PermissionSubjectDto> = {
  id: s.string(),
  type: typePermissionSubjectDtoSchema,
  displayName: s.optional(s.string()),
};

export const permissionSubjectDtoInternalSchema: Schema<PermissionSubjectDto> =
  s.object<PermissionSubjectDto>(permissionSubjectDtoProperties, { additionalProperties: s.json() });

export const permissionSubjectDtoSchema: Schema<PermissionSubjectDto> = s.lazySchema(() =>
  s.object<PermissionSubjectDto>(
    {
      ...permissionSubjectDtoProperties,
      id: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
