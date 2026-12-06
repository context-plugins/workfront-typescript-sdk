import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberGrantDtoInternalSchema,
  memberGrantDtoSchema,
  type MemberGrantDto,
} from "./member-grant-dto.js";
import {
  memberRevokeDtoInternalSchema,
  memberRevokeDtoSchema,
  type MemberRevokeDto,
} from "./member-revoke-dto.js";
import { wildcardSchema, type Wildcard } from "./wildcard.js";

/** Bulk grant, update, and revoke operations for resource members */
export type UpdateMembersRequestDto = {
  /** Members to grant new access to */
  grant?: MemberGrantDto[];
  /** Members whose existing role should be changed */
  update?: MemberGrantDto[];
  /** Members to revoke all access from */
  revoke?: MemberRevokeDto[];
  /**
   * Set inheritance for a record-type (true=inherited, false=view-only). Only valid for
   * record-types.
   */
  inheritViewOnly?: boolean;
  /** Set wildcard access mode for a record. Only valid for records. */
  wildcard?: Wildcard;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateMembersRequestDtoProperties: s.Shape<UpdateMembersRequestDto> = {
  grant: s.optional(s.array(s.lazy(() => memberGrantDtoInternalSchema))),
  update: s.optional(s.array(s.lazy(() => memberGrantDtoInternalSchema))),
  revoke: s.optional(s.array(s.lazy(() => memberRevokeDtoInternalSchema))),
  inheritViewOnly: s.optional(s.boolean()),
  wildcard: s.optional(s.lazy(() => wildcardSchema)),
};

export const updateMembersRequestDtoInternalSchema: Schema<UpdateMembersRequestDto> =
  s.object<UpdateMembersRequestDto>(updateMembersRequestDtoProperties, { additionalProperties: s.json() });

export const updateMembersRequestDtoSchema: Schema<UpdateMembersRequestDto> = s.lazySchema(() =>
  s.object<UpdateMembersRequestDto>(
    {
      ...updateMembersRequestDtoProperties,
      grant: s.optional(s.array(s.lazy(() => memberGrantDtoSchema))),
      update: s.optional(s.array(s.lazy(() => memberGrantDtoSchema))),
      revoke: s.optional(s.array(s.lazy(() => memberRevokeDtoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
