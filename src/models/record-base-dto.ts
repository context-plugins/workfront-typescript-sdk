import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coverImageDtoVariantJcipwoSchema,
  type CoverImageDtoVariantJcipwo,
} from "./cover-image-dto-variant-jcipwo.js";
import {
  userReferenceDtoVariantJdvawbSchema,
  type UserReferenceDtoVariantJdvawb,
} from "./user-reference-dto-variant-jdvawb.js";
import {
  userReferenceDtoVariantTbjfnlSchema,
  type UserReferenceDtoVariantTbjfnl,
} from "./user-reference-dto-variant-tbjfnl.js";

/** Partial record data to update. Only provided fields will be updated. */
export type RecordBaseDto = {
  /** Unique identifier of the record */
  id?: string;
  /** User who created this entity */
  createdBy?: UserReferenceDtoVariantJdvawb;
  /** Date/time when this entity was created */
  createdAt?: string;
  /** User who last updated this entity */
  updatedBy?: UserReferenceDtoVariantTbjfnl;
  /** Date/time when this entity was last updated */
  updatedAt?: string;
  /** ID of the record type this record belongs to */
  recordTypeId?: string;
  /** Field data for the record as key-value pairs where keys are field IDs */
  data?: Record<string, unknown>;
  /** URL of the record thumbnail image */
  thumbnailUrl?: string;
  /** Cover image information for the record */
  coverImage?: CoverImageDtoVariantJcipwo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordBaseDtoProperties: s.Shape<RecordBaseDto> = {
  id: s.optional(s.string()),
  createdBy: s.optional(s.lazy(() => userReferenceDtoVariantJdvawbSchema)),
  createdAt: s.optional(s.string()),
  updatedBy: s.optional(s.lazy(() => userReferenceDtoVariantTbjfnlSchema)),
  updatedAt: s.optional(s.string()),
  recordTypeId: s.optional(s.string()),
  data: s.optional(s.record(s.string(), s.unknown())),
  thumbnailUrl: s.optional(s.string()),
  coverImage: s.optional(s.lazy(() => coverImageDtoVariantJcipwoSchema)),
};

export const recordBaseDtoInternalSchema: Schema<RecordBaseDto> = s.object<RecordBaseDto>(
  recordBaseDtoProperties,
  { additionalProperties: s.json() },
);

export const recordBaseDtoSchema: Schema<RecordBaseDto> = s.lazySchema(() =>
  s.object<RecordBaseDto>(
    {
      ...recordBaseDtoProperties,
      createdAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      updatedAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
    },
    { additionalProperties: s.json() },
  ),
);
