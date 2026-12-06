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

/** Record payload. Present on successful create, update, and patch items. */
export type RecordDto2RecordBulkResultItemDtoObject = {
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
  /** Alias of the record type (only populated when aliased=true) */
  recordTypeAlias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const recordDto2RecordBulkResultItemDtoObjectProperties: s.Shape<RecordDto2RecordBulkResultItemDtoObject> = {
  id: s.optional(s.string()),
  createdBy: s.optional(s.lazy(() => userReferenceDtoVariantJdvawbSchema)),
  createdAt: s.optional(s.string()),
  updatedBy: s.optional(s.lazy(() => userReferenceDtoVariantTbjfnlSchema)),
  updatedAt: s.optional(s.string()),
  recordTypeId: s.optional(s.string()),
  data: s.optional(s.record(s.string(), s.unknown())),
  thumbnailUrl: s.optional(s.string()),
  coverImage: s.optional(s.lazy(() => coverImageDtoVariantJcipwoSchema)),
  recordTypeAlias: s.optional(s.string()),
};

export const recordDto2RecordBulkResultItemDtoObjectInternalSchema: Schema<RecordDto2RecordBulkResultItemDtoObject> =
  s.object<RecordDto2RecordBulkResultItemDtoObject>(recordDto2RecordBulkResultItemDtoObjectProperties, {
    additionalProperties: s.json(),
  });

export const recordDto2RecordBulkResultItemDtoObjectSchema: Schema<RecordDto2RecordBulkResultItemDtoObject> =
  s.lazySchema(() =>
    s.object<RecordDto2RecordBulkResultItemDtoObject>(
      {
        ...recordDto2RecordBulkResultItemDtoObjectProperties,
        createdAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
        updatedAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
      },
      { additionalProperties: s.json() },
    ),
  );
