import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupDtoInternalSchema, groupDtoSchema, type GroupDto } from "./group-dto.js";
import { sortDtoInternalSchema, sortDtoSchema, type SortDto } from "./sort-dto.js";
import {
  typeWorkfrontPlanningApiVersion2ViewsApiSchema,
  type TypeWorkfrontPlanningApiVersion2ViewsApi,
} from "./type-workfront-planning-api-version2-views-api.js";
import {
  filterNodeDtoViewDtoInternalSchema,
  filterNodeDtoViewDtoSchema,
  type FilterNodeDtoViewDto,
} from "./unions/filter-node-dto-view-dto.js";
import {
  userReferenceDtoViewDtoVariantTbjfnlSchema,
  type UserReferenceDtoViewDtoVariantTbjfnl,
} from "./user-reference-dto-view-dto-variant-tbjfnl.js";
import {
  userReferenceDtoViewDtoSchema,
  type UserReferenceDtoViewDto,
} from "./user-reference-dto-view-dto.js";
import {
  viewMetadataDtoViewDtoInternalSchema,
  viewMetadataDtoViewDtoSchema,
  type ViewMetadataDtoViewDto,
} from "./view-metadata-dto-view-dto.js";

/** View data containing all view properties */
export type ViewDto = {
  /** Unique identifier of the entity */
  id?: string;
  /** User who created this entity */
  createdBy?: UserReferenceDtoViewDto;
  /** Date/time when this entity was created */
  createdAt?: string;
  /** User who last updated this entity */
  updatedBy?: UserReferenceDtoViewDtoVariantTbjfnl;
  /** Date/time when this entity was last updated */
  updatedAt?: string;
  /**
   * Name of the view. Maximum 255 characters; cannot be blank. Each record type allows up to 100
   * personal views.
   */
  name: string;
  /** Type of the view (TABLE, TIMELINE, CALENDAR, LIST, GALLERY) */
  type: TypeWorkfrontPlanningApiVersion2ViewsApi;
  /** ID of the record type this view belongs to */
  recordTypeId?: string;
  /** Filter conditions applied to records in this view */
  filter?: FilterNodeDtoViewDto[];
  /** Grouping configuration for records in this view */
  grouping?: GroupDto[];
  /** Sorting configuration for records in this view */
  sorting?: SortDto[];
  /** View-specific metadata (column widths, date fields, etc.) */
  metadata?: ViewMetadataDtoViewDto;
  /** Whether this view is hidden from the view list */
  isHidden?: boolean;
  /** Whether this view is publicly shared via a link */
  isPublicShared?: boolean;
  /** Whether this view is restricted (limited access for global/dynamic record types) */
  isRestricted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const viewDtoProperties: s.Shape<ViewDto> = {
  id: s.optional(s.string()),
  createdBy: s.optional(s.lazy(() => userReferenceDtoViewDtoSchema)),
  createdAt: s.optional(s.string()),
  updatedBy: s.optional(s.lazy(() => userReferenceDtoViewDtoVariantTbjfnlSchema)),
  updatedAt: s.optional(s.string()),
  name: s.string(),
  type: typeWorkfrontPlanningApiVersion2ViewsApiSchema,
  recordTypeId: s.optional(s.string()),
  filter: s.optional(s.array(s.lazy(() => filterNodeDtoViewDtoInternalSchema))),
  grouping: s.optional(s.array(s.lazy(() => groupDtoInternalSchema))),
  sorting: s.optional(s.array(s.lazy(() => sortDtoInternalSchema))),
  metadata: s.optional(s.lazy(() => viewMetadataDtoViewDtoInternalSchema)),
  isHidden: s.optional(s.boolean()),
  isPublicShared: s.optional(s.boolean()),
  isRestricted: s.optional(s.boolean()),
};

export const viewDtoInternalSchema: Schema<ViewDto> = s.object<ViewDto>(viewDtoProperties, {
  additionalProperties: s.json(),
});

export const viewDtoSchema: Schema<ViewDto> = s.lazySchema(() =>
  s.object<ViewDto>(
    {
      ...viewDtoProperties,
      createdAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      updatedAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      name: s.string().check(s.minLength(0), s.maxLength(255)),
      filter: s.optional(s.array(s.lazy(() => filterNodeDtoViewDtoSchema))),
      grouping: s.optional(s.array(s.lazy(() => groupDtoSchema))),
      sorting: s.optional(s.array(s.lazy(() => sortDtoSchema))),
      metadata: s.optional(s.lazy(() => viewMetadataDtoViewDtoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
