import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Display format: TEXT (default), PROGRESS_BAR, or PROGRESS_CIRCLE */
export const VisualizationType = {
  Text: "TEXT",
  ProgressBar: "PROGRESS_BAR",
  ProgressCircle: "PROGRESS_CIRCLE",
} as const;
export type VisualizationType = (typeof VisualizationType)[keyof typeof VisualizationType] | (string & {});

export const visualizationTypeSchema: EnumSchema<VisualizationType> =
  s.enumOf<VisualizationType>(VisualizationType);
