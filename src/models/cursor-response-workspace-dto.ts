import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorInfoCursorResponseWorkspaceDtoSchema,
  type CursorInfoCursorResponseWorkspaceDto,
} from "./cursor-info-cursor-response-workspace-dto.js";
import {
  workspaceBaseDtoInternalSchema,
  workspaceBaseDtoSchema,
  type WorkspaceBaseDto,
} from "./workspace-base-dto.js";

/** Cursor-paginated list of workspaces */
export type CursorResponseWorkspaceDto = {
  /** List of workspaces in the current page */
  content?: WorkspaceBaseDto[];
  /** Cursor metadata for fetching subsequent pages */
  cursor?: CursorInfoCursorResponseWorkspaceDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cursorResponseWorkspaceDtoProperties: s.Shape<CursorResponseWorkspaceDto> = {
  content: s.optional(s.array(s.lazy(() => workspaceBaseDtoInternalSchema))),
  cursor: s.optional(s.lazy(() => cursorInfoCursorResponseWorkspaceDtoSchema)),
};

export const cursorResponseWorkspaceDtoInternalSchema: Schema<CursorResponseWorkspaceDto> =
  s.object<CursorResponseWorkspaceDto>(cursorResponseWorkspaceDtoProperties, {
    additionalProperties: s.json(),
  });

export const cursorResponseWorkspaceDtoSchema: Schema<CursorResponseWorkspaceDto> = s.lazySchema(() =>
  s.object<CursorResponseWorkspaceDto>(
    {
      ...cursorResponseWorkspaceDtoProperties,
      content: s.optional(s.array(s.lazy(() => workspaceBaseDtoSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
