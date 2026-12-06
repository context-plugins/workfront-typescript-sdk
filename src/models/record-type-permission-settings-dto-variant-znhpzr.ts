import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import {
  permissionSubjectDtoInternalSchema,
  permissionSubjectDtoSchema,
  type PermissionSubjectDto,
} from "./permission-subject-dto.js";

/**
 * Default record-level permission rule for this record type. On read, the resolved rule for the
 * current workspace context (defaulted to OPEN when never configured); omitted when the
 * default-record-permissions feature is disabled. On PATCH/PUT, set this to configure the rule —
 * for global record types it applies to the workspace given by the scopeWorkspaceId query param
 * (defaulting to the primary workspace).
 */
export type RecordTypePermissionSettingsDtoVariantZnhpzr = {
  /**
   * OPEN (all workspace contributors can edit new records) or RESTRICTED (only the creator +
   * selected subjects can edit; inheritance of edit access disabled)
   */
  mode: Mode;
  /**
   * Subjects with explicit edit access in RESTRICTED mode. Retained across mode toggles so a prior
   * selection is restored when switching back to RESTRICTED.
   */
  subjects?: PermissionSubjectDto[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordTypePermissionSettingsDtoVariantZnhpzrProperties: s.Shape<RecordTypePermissionSettingsDtoVariantZnhpzr> =
  {
    mode: modeSchema,
    subjects: s.optional(s.array(s.lazy(() => permissionSubjectDtoInternalSchema))),
  };

export const recordTypePermissionSettingsDtoVariantZnhpzrInternalSchema: Schema<RecordTypePermissionSettingsDtoVariantZnhpzr> =
  s.object<RecordTypePermissionSettingsDtoVariantZnhpzr>(
    recordTypePermissionSettingsDtoVariantZnhpzrProperties,
    { additionalProperties: s.json() },
  );

export const recordTypePermissionSettingsDtoVariantZnhpzrSchema: Schema<RecordTypePermissionSettingsDtoVariantZnhpzr> =
  s.lazySchema(() =>
    s.object<RecordTypePermissionSettingsDtoVariantZnhpzr>(
      {
        ...recordTypePermissionSettingsDtoVariantZnhpzrProperties,
        subjects: s.optional(s.array(s.lazy(() => permissionSubjectDtoSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
