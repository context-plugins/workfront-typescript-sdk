import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the view (TABLE, TIMELINE, CALENDAR, LIST, GALLERY) */
export const TypeWorkfrontPlanningApiVersion2ViewsApi = {
  Table: "table",
  Timeline: "timeline",
  Calendar: "calendar",
  List: "list",
  Gallery: "gallery",
} as const;
export type TypeWorkfrontPlanningApiVersion2ViewsApi =
  | (typeof TypeWorkfrontPlanningApiVersion2ViewsApi)[keyof typeof TypeWorkfrontPlanningApiVersion2ViewsApi]
  | (string & {});

export const typeWorkfrontPlanningApiVersion2ViewsApiSchema: EnumSchema<TypeWorkfrontPlanningApiVersion2ViewsApi> =
  s.enumOf<TypeWorkfrontPlanningApiVersion2ViewsApi>(TypeWorkfrontPlanningApiVersion2ViewsApi);
