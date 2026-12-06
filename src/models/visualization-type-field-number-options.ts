import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const VisualizationTypeFieldNumberOptions = {
  Text: "TEXT",
  ProgressBar: "PROGRESS_BAR",
  ProgressCircle: "PROGRESS_CIRCLE",
} as const;
export type VisualizationTypeFieldNumberOptions =
  | (typeof VisualizationTypeFieldNumberOptions)[keyof typeof VisualizationTypeFieldNumberOptions]
  | (string & {});

export const visualizationTypeFieldNumberOptionsSchema: EnumSchema<VisualizationTypeFieldNumberOptions> =
  s.enumOf<VisualizationTypeFieldNumberOptions>(VisualizationTypeFieldNumberOptions);
