import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selectedGroupColoringSchema, type SelectedGroupColoring } from "./selected-group-coloring.js";

export type GroupColoring = {
  selected?: SelectedGroupColoring;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupColoringSchema: Schema<GroupColoring> = s.object<GroupColoring>(
  {
    selected: s.optional(s.lazy(() => selectedGroupColoringSchema)),
  },
  { additionalProperties: s.json() },
);
