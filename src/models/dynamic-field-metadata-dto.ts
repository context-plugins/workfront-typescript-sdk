import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Dynamic field metadata for global/dynamic record types */
export type DynamicFieldMetadataDto = {
  /** Workspace ID this view is scoped to */
  scopeWorkspaceId?: string;
  /** Field IDs that are workspace-specific (dynamic) in this view */
  dynamicFieldIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dynamicFieldMetadataDtoProperties: s.Shape<DynamicFieldMetadataDto> = {
  scopeWorkspaceId: s.optional(s.string()),
  dynamicFieldIds: s.optional(s.array(s.string())),
};

export const dynamicFieldMetadataDtoInternalSchema: Schema<DynamicFieldMetadataDto> =
  s.object<DynamicFieldMetadataDto>(dynamicFieldMetadataDtoProperties, { additionalProperties: s.json() });

export const dynamicFieldMetadataDtoSchema: Schema<DynamicFieldMetadataDto> = s.lazySchema(() =>
  s.object<DynamicFieldMetadataDto>(
    {
      ...dynamicFieldMetadataDtoProperties,
      dynamicFieldIds: s.optional(s.array(s.string()).check(s.uniqueItems())),
    },
    { additionalProperties: s.json() },
  ),
);
