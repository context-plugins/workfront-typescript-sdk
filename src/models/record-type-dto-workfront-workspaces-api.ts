import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDtoWorkfrontWorkspacesApiSchema,
  type FieldDtoWorkfrontWorkspacesApi,
} from "./field-dto-workfront-workspaces-api.js";
import { permissionSchema, type Permission } from "./permission.js";
import {
  recordTypeExternalOptionsDtoSchema,
  type RecordTypeExternalOptionsDto,
} from "./record-type-external-options-dto.js";

export type RecordTypeDtoWorkfrontWorkspacesApi = {
  id?: string;
  createdBy?: string;
  createdAt?: string;
  updatedBy?: string;
  updatedAt?: string;
  customerId?: string;
  imsOrgId?: string;
  alias?: string;
  displayName?: string;
  permission?: Permission;
  primaryFieldId?: string;
  icon?: string;
  description?: string;
  color?: string;
  fields?: FieldDtoWorkfrontWorkspacesApi[];
  isExternal?: boolean;
  externalOptions?: RecordTypeExternalOptionsDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordTypeDtoWorkfrontWorkspacesApiSchema: Schema<RecordTypeDtoWorkfrontWorkspacesApi> =
  s.object<RecordTypeDtoWorkfrontWorkspacesApi>(
    {
      id: s.optional(s.string()),
      createdBy: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      updatedBy: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      customerId: s.optional(s.string()),
      imsOrgId: s.optional(s.string()),
      alias: s.optional(s.string()),
      displayName: s.optional(s.string()),
      permission: s.optional(s.lazy(() => permissionSchema)),
      primaryFieldId: s.optional(s.string()),
      icon: s.optional(s.string()),
      description: s.optional(s.string()),
      color: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldDtoWorkfrontWorkspacesApiSchema))),
      isExternal: s.optional(s.boolean()),
      externalOptions: s.optional(s.lazy(() => recordTypeExternalOptionsDtoSchema)),
    },
    { additionalProperties: s.json() },
  );
