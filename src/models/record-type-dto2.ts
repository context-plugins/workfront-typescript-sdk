import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authzSubjectDtoV2Schema, type AuthzSubjectDtoV2 } from "./authz-subject-dto-v2.js";
import {
  recordTypeExternalOptionsDto2Schema,
  type RecordTypeExternalOptionsDto2,
} from "./record-type-external-options-dto2.js";
import {
  recordTypePermissionSettingsDtoVariantZnhpzrInternalSchema,
  recordTypePermissionSettingsDtoVariantZnhpzrSchema,
  type RecordTypePermissionSettingsDtoVariantZnhpzr,
} from "./record-type-permission-settings-dto-variant-znhpzr.js";
import {
  userReferenceDtoVariantJdvawbSchema,
  type UserReferenceDtoVariantJdvawb,
} from "./user-reference-dto-variant-jdvawb.js";
import {
  userReferenceDtoVariantTbjfnlSchema,
  type UserReferenceDtoVariantTbjfnl,
} from "./user-reference-dto-variant-tbjfnl.js";

/** Complete record type data including linkability settings and external options */
export type RecordTypeDto2 = {
  /** Unique identifier of the entity */
  id?: string;
  /** User who created this entity */
  createdBy?: UserReferenceDtoVariantJdvawb;
  /** Date/time when this entity was created */
  createdAt?: string;
  /** User who last updated this entity */
  updatedBy?: UserReferenceDtoVariantTbjfnl;
  /** Date/time when this entity was last updated */
  updatedAt?: string;
  /** Unique alias identifier for the record type */
  alias?: string;
  /** Display name of the record type. Maximum 255 characters; cannot be blank. */
  displayName: string;
  /** Description of the record type purpose. Maximum 1024 characters. */
  description?: string;
  /** ID of the primary field for this record type */
  primaryFieldId?: string;
  /** Icon identifier for the record type */
  icon?: string;
  /** Color theme for the record type */
  color?: string;
  /** Indicates if this is an external record type */
  isExternal?: boolean;
  /**
   * ID of an existing global record type to attach to the workspace (used only on create). When
   * provided, the record type is not created but attached as a dynamic usage.
   */
  sourceRecordTypeId?: string;
  /**
   * Default record-level permission rule for this record type. On read, the resolved rule for the
   * current workspace context (defaulted to OPEN when never configured); omitted when the
   * default-record-permissions feature is disabled. On PATCH/PUT, set this to configure the rule —
   * for global record types it applies to the workspace given by the scopeWorkspaceId query param
   * (defaulting to the primary workspace).
   */
  permissionSettings?: RecordTypePermissionSettingsDtoVariantZnhpzr;
  /** External options for external record types */
  externalOptions?: RecordTypeExternalOptionsDto2;
  /** Indicates if this record type can be linked with all workspaces */
  linkableWithAllWorkspaces?: boolean;
  /** List of workspace IDs that this record type can be linked with */
  linkableWithWorkspaceIds?: string[];
  /** ID of the global record type workspace field */
  globalRecordTypeWorkspaceFieldId?: string;
  /** Indicates if this is a global record type */
  isGlobal?: boolean;
  /** List of subjects authorized to create dynamic record types from this global record type */
  authorizedToCreateDynamicRecordType?: AuthzSubjectDtoV2[];
  /** ID of the workspace where this global record type was originally created */
  primaryWorkspaceId?: string;
  /** List of workspace IDs that use this global record type dynamically */
  dynamicWorkspaceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordTypeDto2Properties: s.Shape<RecordTypeDto2> = {
  id: s.optional(s.string()),
  createdBy: s.optional(s.lazy(() => userReferenceDtoVariantJdvawbSchema)),
  createdAt: s.optional(s.string()),
  updatedBy: s.optional(s.lazy(() => userReferenceDtoVariantTbjfnlSchema)),
  updatedAt: s.optional(s.string()),
  alias: s.optional(s.string()),
  displayName: s.string(),
  description: s.optional(s.string()),
  primaryFieldId: s.optional(s.string()),
  icon: s.optional(s.string()),
  color: s.optional(s.string()),
  isExternal: s.optional(s.boolean()),
  sourceRecordTypeId: s.optional(s.string()),
  permissionSettings: s.optional(s.lazy(() => recordTypePermissionSettingsDtoVariantZnhpzrInternalSchema)),
  externalOptions: s.optional(s.lazy(() => recordTypeExternalOptionsDto2Schema)),
  linkableWithAllWorkspaces: s.optional(s.boolean()),
  linkableWithWorkspaceIds: s.optional(s.array(s.string())),
  globalRecordTypeWorkspaceFieldId: s.optional(s.string()),
  isGlobal: s.optional(s.boolean()),
  authorizedToCreateDynamicRecordType: s.optional(s.array(s.lazy(() => authzSubjectDtoV2Schema))),
  primaryWorkspaceId: s.optional(s.string()),
  dynamicWorkspaceIds: s.optional(s.array(s.string())),
};

export const recordTypeDto2InternalSchema: Schema<RecordTypeDto2> = s.object<RecordTypeDto2>(
  recordTypeDto2Properties,
  { additionalProperties: s.json() },
);

export const recordTypeDto2Schema: Schema<RecordTypeDto2> = s.lazySchema(() =>
  s.object<RecordTypeDto2>(
    {
      ...recordTypeDto2Properties,
      createdAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      updatedAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      displayName: s.string().check(s.minLength(0), s.maxLength(255)),
      description: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      permissionSettings: s.optional(s.lazy(() => recordTypePermissionSettingsDtoVariantZnhpzrSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
