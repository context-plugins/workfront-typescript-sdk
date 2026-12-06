import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortObjectSchema, type SortObject } from "./sort-object.js";

export type PageableObject = {
  paged?: boolean;
  pageSize?: number;
  pageNumber?: number;
  offset?: number;
  sort?: SortObject;
  unpaged?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pageableObjectSchema: Schema<PageableObject> = s.object<PageableObject>(
  {
    paged: s.optional(s.boolean()),
    pageSize: s.optional(s.int()),
    pageNumber: s.optional(s.int()),
    offset: s.optional(s.int()),
    sort: s.optional(s.lazy(() => sortObjectSchema)),
    unpaged: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
