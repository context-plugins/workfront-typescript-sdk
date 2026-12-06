import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";
import {
  recordTypeDtoWorkfrontWorkspacesApiSchema,
  type RecordTypeDtoWorkfrontWorkspacesApi,
} from "./record-type-dto-workfront-workspaces-api.js";
import { recordTypeSectionDtoSchema, type RecordTypeSectionDto } from "./record-type-section-dto.js";

export type WorkspaceDto = {
  id?: string;
  createdBy?: string;
  createdAt?: string;
  updatedBy?: string;
  updatedAt?: string;
  customerId?: string;
  imsOrgId?: string;
  alias?: string;
  name?: string;
  description?: string;
  color?: string;
  permission?: Permission;
  icon?: string;
  recordTypes?: RecordTypeDtoWorkfrontWorkspacesApi[];
  recordTypeSections?: RecordTypeSectionDto[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceDtoSchema: Schema<WorkspaceDto> = s.object<WorkspaceDto>(
  {
    id: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedBy: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    customerId: s.optional(s.string()),
    imsOrgId: s.optional(s.string()),
    alias: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    color: s.optional(s.string()),
    permission: s.optional(s.lazy(() => permissionSchema)),
    icon: s.optional(s.string()),
    recordTypes: s.optional(s.array(s.lazy(() => recordTypeDtoWorkfrontWorkspacesApiSchema))),
    recordTypeSections: s.optional(s.array(s.lazy(() => recordTypeSectionDtoSchema))),
  },
  { additionalProperties: s.json() },
);
