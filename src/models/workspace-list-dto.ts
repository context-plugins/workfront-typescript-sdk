import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";
import { workspaceDtoSchema, type WorkspaceDto } from "./workspace-dto.js";

export type WorkspaceListDto = {
  workspaces?: WorkspaceDto[];
  permission?: Permission;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceListDtoSchema: Schema<WorkspaceListDto> = s.object<WorkspaceListDto>(
  {
    workspaces: s.optional(s.array(s.lazy(() => workspaceDtoSchema))),
    permission: s.optional(s.lazy(() => permissionSchema)),
  },
  { additionalProperties: s.json() },
);
