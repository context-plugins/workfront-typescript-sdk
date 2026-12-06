import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coloringViewMetadataDtoSchema, type ColoringViewMetadataDto } from "./coloring-view-metadata-dto.js";
import { columnMetadataSchema, type ColumnMetadata } from "./column-metadata.js";
import {
  dynamicFieldMetadataDtoInternalSchema,
  dynamicFieldMetadataDtoSchema,
  type DynamicFieldMetadataDto,
} from "./dynamic-field-metadata-dto.js";
import { rowHeightSchema, type RowHeight } from "./row-height.js";
import { timelineLayoutSchema, type TimelineLayout } from "./timeline-layout.js";
import { timelineScaleSchema, type TimelineScale } from "./timeline-scale.js";

/** View-specific metadata (column widths, date fields, etc.) */
export type ViewMetadataDtoViewDto = {
  /** Type of the view metadata (should match view type) */
  type?: string;
  /** Whether to show thumbnail images in the view */
  showThumbnail?: boolean;
  /** Whether to show record coloring in the view */
  showRecordColoring?: boolean;
  /** Column metadata for table views (visibility and width) */
  columnMetadata?: ColumnMetadata[];
  /** New column metadata for table views (visible fields only) */
  newColumnMetadata?: ColumnMetadata[];
  /** Custom row order for table views (deprecated) */
  rowOrder?: string[];
  /** Field ID of the start date field (required for timeline and calendar views) */
  startDateKey?: string;
  /** Field ID of the end date field (for timeline and calendar views) */
  endDateKey?: string;
  /** Timeline scale type for timeline views */
  timelineScale?: TimelineScale;
  /** Field IDs to display on timeline bars or calendar cards */
  cardFieldIds?: string[];
  /** Coloring configuration for conditional formatting */
  coloring?: ColoringViewMetadataDto;
  /** Row height setting for table and calendar views */
  rowHeight?: RowHeight;
  /** Whether to truncate record content in timeline views */
  truncateRecordContent?: boolean;
  /** Layout for timeline views: 'stacked' or 'swimlane' */
  timelineLayout?: TimelineLayout;
  /** Dynamic field metadata for global/dynamic record types */
  dynamicFieldMetadata?: DynamicFieldMetadataDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const viewMetadataDtoViewDtoProperties: s.Shape<ViewMetadataDtoViewDto> = {
  type: s.optional(s.string()),
  showThumbnail: s.optional(s.boolean()),
  showRecordColoring: s.optional(s.boolean()),
  columnMetadata: s.optional(s.array(s.lazy(() => columnMetadataSchema))),
  newColumnMetadata: s.optional(s.array(s.lazy(() => columnMetadataSchema))),
  rowOrder: s.optional(s.array(s.string())),
  startDateKey: s.optional(s.string()),
  endDateKey: s.optional(s.string()),
  timelineScale: s.optional(s.lazy(() => timelineScaleSchema)),
  cardFieldIds: s.optional(s.array(s.string())),
  coloring: s.optional(s.lazy(() => coloringViewMetadataDtoSchema)),
  rowHeight: s.optional(s.lazy(() => rowHeightSchema)),
  truncateRecordContent: s.optional(s.boolean()),
  timelineLayout: s.optional(s.lazy(() => timelineLayoutSchema)),
  dynamicFieldMetadata: s.optional(s.lazy(() => dynamicFieldMetadataDtoInternalSchema)),
};

export const viewMetadataDtoViewDtoInternalSchema: Schema<ViewMetadataDtoViewDto> =
  s.object<ViewMetadataDtoViewDto>(viewMetadataDtoViewDtoProperties, { additionalProperties: s.json() });

export const viewMetadataDtoViewDtoSchema: Schema<ViewMetadataDtoViewDto> = s.lazySchema(() =>
  s.object<ViewMetadataDtoViewDto>(
    {
      ...viewMetadataDtoViewDtoProperties,
      dynamicFieldMetadata: s.optional(s.lazy(() => dynamicFieldMetadataDtoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
