import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import {
  permissionSubjectDtoInternalSchema,
  permissionSubjectDtoSchema,
  type PermissionSubjectDto,
} from "./permission-subject-dto.js";

/** Default record-level permission rule for a record type */
export type RecordTypePermissionSettingsDto = {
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

const recordTypePermissionSettingsDtoProperties: s.Shape<RecordTypePermissionSettingsDto> = {
  mode: modeSchema,
  subjects: s.optional(s.array(s.lazy(() => permissionSubjectDtoInternalSchema))),
};

export const recordTypePermissionSettingsDtoInternalSchema: Schema<RecordTypePermissionSettingsDto> =
  s.object<RecordTypePermissionSettingsDto>(recordTypePermissionSettingsDtoProperties, {
    additionalProperties: s.json(),
  });

export const recordTypePermissionSettingsDtoSchema: Schema<RecordTypePermissionSettingsDto> = s.lazySchema(
  () =>
    s.object<RecordTypePermissionSettingsDto>(
      {
        ...recordTypePermissionSettingsDtoProperties,
        subjects: s.optional(s.array(s.lazy(() => permissionSubjectDtoSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
