import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordTypeSectionDto2InternalSchema,
  recordTypeSectionDto2Schema,
  type RecordTypeSectionDto2,
} from "./record-type-section-dto2.js";
import {
  userReferenceDtoWorkspaceBaseDtoVariantJdvawbSchema,
  type UserReferenceDtoWorkspaceBaseDtoVariantJdvawb,
} from "./user-reference-dto-workspace-base-dto-variant-jdvawb.js";
import {
  userReferenceDtoWorkspaceBaseDtoSchema,
  type UserReferenceDtoWorkspaceBaseDto,
} from "./user-reference-dto-workspace-base-dto.js";

/** Base class for Workspace DTOs containing common workspace properties */
export type WorkspaceBaseDto = {
  /** Unique identifier of the entity */
  id?: string;
  /** User who created this entity */
  createdBy?: UserReferenceDtoWorkspaceBaseDtoVariantJdvawb;
  /** Date/time when this entity was created */
  createdAt?: string;
  /** User who last updated this entity */
  updatedBy?: UserReferenceDtoWorkspaceBaseDto;
  /** Date/time when this entity was last updated */
  updatedAt?: string;
  /** Unique alias identifier for the workspace */
  alias?: string;
  /** Display name of the workspace. Maximum 256 characters; cannot be blank. */
  name?: string;
  /** Description of the workspace purpose and content. Maximum 1024 characters. */
  description?: string;
  /** Color theme for the workspace */
  color?: string;
  /** Icon identifier for the workspace */
  icon?: string;
  /** User ID of the workspace owner */
  ownerId?: string;
  /** List of record type sections for organizing record types */
  recordTypeSections?: RecordTypeSectionDto2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspaceBaseDtoProperties: s.Shape<WorkspaceBaseDto> = {
  id: s.optional(s.string()),
  createdBy: s.optional(s.lazy(() => userReferenceDtoWorkspaceBaseDtoVariantJdvawbSchema)),
  createdAt: s.optional(s.string()),
  updatedBy: s.optional(s.lazy(() => userReferenceDtoWorkspaceBaseDtoSchema)),
  updatedAt: s.optional(s.string()),
  alias: s.optional(s.string()),
  name: s.optional(s.string()),
  description: s.optional(s.string()),
  color: s.optional(s.string()),
  icon: s.optional(s.string()),
  ownerId: s.optional(s.string()),
  recordTypeSections: s.optional(s.array(s.lazy(() => recordTypeSectionDto2InternalSchema))),
};

export const workspaceBaseDtoInternalSchema: Schema<WorkspaceBaseDto> = s.object<WorkspaceBaseDto>(
  workspaceBaseDtoProperties,
  { additionalProperties: s.json() },
);

export const workspaceBaseDtoSchema: Schema<WorkspaceBaseDto> = s.lazySchema(() =>
  s.object<WorkspaceBaseDto>(
    {
      ...workspaceBaseDtoProperties,
      createdAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      updatedAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      name: s.optional(s.string().check(s.minLength(0), s.maxLength(256))),
      description: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      recordTypeSections: s.optional(s.array(s.lazy(() => recordTypeSectionDto2Schema))),
    },
    { additionalProperties: s.json() },
  ),
);
