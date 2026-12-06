import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Timeline scale type for timeline views */
export const TimelineScale = {
  Year: "YEAR",
  Quarter: "QUARTER",
  Month: "MONTH",
  Week: "WEEK",
} as const;
export type TimelineScale = (typeof TimelineScale)[keyof typeof TimelineScale] | (string & {});

export const timelineScaleSchema: EnumSchema<TimelineScale> = s.enumOf<TimelineScale>(TimelineScale);
