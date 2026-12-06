import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverImageSchema, type CoverImage } from "./cover-image.js";
import { recordExternalOptionsSchema, type RecordExternalOptions } from "./record-external-options.js";

export type RecordDto = {
  id?: string;
  createdBy?: string;
  createdAt?: string;
  updatedBy?: string;
  updatedAt?: string;
  customerId?: string;
  imsOrgId?: string;
  recordTypeId?: string;
  data?: Record<string, Record<string, unknown>>;
  recordExternalOptions?: RecordExternalOptions;
  thumbnailUrl?: string;
  coverImage?: CoverImage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordDtoSchema: Schema<RecordDto> = s.object<RecordDto>(
  {
    id: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedBy: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    customerId: s.optional(s.string()),
    imsOrgId: s.optional(s.string()),
    recordTypeId: s.optional(s.string()),
    data: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    recordExternalOptions: s.optional(s.lazy(() => recordExternalOptionsSchema)),
    thumbnailUrl: s.optional(s.string()),
    coverImage: s.optional(s.lazy(() => coverImageSchema)),
  },
  { additionalProperties: s.json() },
);
