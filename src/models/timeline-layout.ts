import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Layout for timeline views: 'stacked' or 'swimlane' */
export const TimelineLayout = {
  Stacked: "stacked",
  Swimlane: "swimlane",
} as const;
export type TimelineLayout = (typeof TimelineLayout)[keyof typeof TimelineLayout] | (string & {});

export const timelineLayoutSchema: EnumSchema<TimelineLayout> = s.enumOf<TimelineLayout>(TimelineLayout);
