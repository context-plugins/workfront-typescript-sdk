import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Current user's effective permissions on a resource */
export type PermissionDto = {
  /** Whether the user can view this resource */
  canView?: boolean;
  /** Whether the user can edit this resource */
  canEdit?: boolean;
  /** Whether the user can delete this resource */
  canDelete?: boolean;
  /** Whether the user can add items to this resource */
  canAdd?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionDtoSchema: Schema<PermissionDto> = s.object<PermissionDto>(
  {
    canView: s.optional(s.boolean()),
    canEdit: s.optional(s.boolean()),
    canDelete: s.optional(s.boolean()),
    canAdd: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
