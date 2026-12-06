import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Workspace-member inheritance setting for a record type */
export type InheritanceDto = {
  /**
   * When true, workspace members inherit their workspace-level access on this record type. When
   * false, workspace members are restricted to view-only.
   */
  inherited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritanceDtoSchema: Schema<InheritanceDto> = s.object<InheritanceDto>(
  {
    inherited: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
