import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupColoringSchema, type GroupColoring } from "./group-coloring.js";
import { recordColoringSchema, type RecordColoring } from "./record-coloring.js";

export type Coloring = {
  record?: RecordColoring;
  group?: GroupColoring;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coloringSchema: Schema<Coloring> = s.object<Coloring>(
  {
    record: s.optional(s.lazy(() => recordColoringSchema)),
    group: s.optional(s.lazy(() => groupColoringSchema)),
  },
  { additionalProperties: s.json() },
);
