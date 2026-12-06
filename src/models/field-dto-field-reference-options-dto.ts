import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldAttachmentOptionsDtoSchema,
  type FieldAttachmentOptionsDto,
} from "./field-attachment-options-dto.js";
import { fieldDateOptionsDtoSchema, type FieldDateOptionsDto } from "./field-date-options-dto.js";
import {
  fieldDtoFieldDtoFieldReferenceOptionsDtoInternalSchema,
  fieldDtoFieldDtoFieldReferenceOptionsDtoSchema,
  type FieldDtoFieldDtoFieldReferenceOptionsDto,
} from "./field-dto-field-dto-field-reference-options-dto.js";
import { fieldFormulaOptionsDtoSchema, type FieldFormulaOptionsDto } from "./field-formula-options-dto.js";
import {
  fieldLookupOptionsDtoInternalSchema,
  fieldLookupOptionsDtoSchema,
  type FieldLookupOptionsDto,
} from "./field-lookup-options-dto.js";
import { fieldMetadataDtoSchema, type FieldMetadataDto } from "./field-metadata-dto.js";
import { fieldNumberOptionsDtoSchema, type FieldNumberOptionsDto } from "./field-number-options-dto.js";
import { fieldOptionDtoSchema, type FieldOptionDto } from "./field-option-dto.js";
import {
  fieldReferenceOptionsDtoInternalSchema,
  fieldReferenceOptionsDtoSchema,
  type FieldReferenceOptionsDto,
} from "./field-reference-options-dto.js";
import { fieldUserOptionsDtoSchema, type FieldUserOptionsDto } from "./field-user-options-dto.js";
import { typeSchema, type Type } from "./type.js";
import {
  userReferenceDtoFieldDtoSchema,
  type UserReferenceDtoFieldDto,
} from "./user-reference-dto-field-dto.js";
import {
  userReferenceDtoVariantJdvawbSchema,
  type UserReferenceDtoVariantJdvawb,
} from "./user-reference-dto-variant-jdvawb.js";

/** Back reference field */
export type FieldDtoFieldReferenceOptionsDto = {
  /** Unique identifier of the field */
  id?: string;
  /** User who created this entity */
  createdBy?: UserReferenceDtoVariantJdvawb;
  /** Date/time when this entity was created */
  createdAt?: string;
  /** User who last updated this entity */
  updatedBy?: UserReferenceDtoFieldDto;
  /** Date/time when this entity was last updated */
  updatedAt?: string;
  /** Unique alias identifier for the field */
  alias?: string;
  /**
   * Display name of the field. Maximum 256 characters; must be unique within the parent record
   * type.
   */
  displayName?: string;
  /**
   * Type of the field. Subject to per-record-type quotas: max 20 PARAGRAPH (long text), max 20
   * FORMULA, max 30 REFERENCE.
   */
  type?: Type;
  /** Description of the field. Maximum 512 characters. */
  description?: string;
  /** Linked field for reference and lookup fields */
  linkedField?: FieldDtoFieldDtoFieldReferenceOptionsDto;
  /** Field options for single-select and multi-select fields */
  options?: FieldOptionDto[];
  /** Default options for single-select and multi-select fields */
  defaultOptions?: string[];
  /** Date field options */
  dateOptions?: FieldDateOptionsDto;
  /** Number field options for number, percentage, and currency fields */
  numberOptions?: FieldNumberOptionsDto;
  /** Reference field options */
  referenceOptions?: FieldReferenceOptionsDto;
  /** Lookup field options */
  lookupOptions?: FieldLookupOptionsDto;
  /** Formula field options */
  formulaOptions?: FieldFormulaOptionsDto;
  /** User field options */
  userOptions?: FieldUserOptionsDto;
  /** Default user option */
  defaultUsers?: string[];
  /** Attachment field options */
  attachmentOptions?: FieldAttachmentOptionsDto;
  /** Indicates if the field has an error */
  hasError?: boolean;
  /** Indicates if the long text field is HTML native */
  isHtmlNative?: boolean;
  /** Field metadata */
  metadata?: FieldMetadataDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fieldDtoFieldReferenceOptionsDtoProperties: s.Shape<FieldDtoFieldReferenceOptionsDto> = {
  id: s.optional(s.string()),
  createdBy: s.optional(s.lazy(() => userReferenceDtoVariantJdvawbSchema)),
  createdAt: s.optional(s.string()),
  updatedBy: s.optional(s.lazy(() => userReferenceDtoFieldDtoSchema)),
  updatedAt: s.optional(s.string()),
  alias: s.optional(s.string()),
  displayName: s.optional(s.string()),
  type: s.optional(s.lazy(() => typeSchema)),
  description: s.optional(s.string()),
  linkedField: s.optional(s.lazy(() => fieldDtoFieldDtoFieldReferenceOptionsDtoInternalSchema)),
  options: s.optional(s.array(s.lazy(() => fieldOptionDtoSchema))),
  defaultOptions: s.optional(s.array(s.string())),
  dateOptions: s.optional(s.lazy(() => fieldDateOptionsDtoSchema)),
  numberOptions: s.optional(s.lazy(() => fieldNumberOptionsDtoSchema)),
  referenceOptions: s.optional(s.lazy(() => fieldReferenceOptionsDtoInternalSchema)),
  lookupOptions: s.optional(s.lazy(() => fieldLookupOptionsDtoInternalSchema)),
  formulaOptions: s.optional(s.lazy(() => fieldFormulaOptionsDtoSchema)),
  userOptions: s.optional(s.lazy(() => fieldUserOptionsDtoSchema)),
  defaultUsers: s.optional(s.array(s.string())),
  attachmentOptions: s.optional(s.lazy(() => fieldAttachmentOptionsDtoSchema)),
  hasError: s.optional(s.boolean()),
  isHtmlNative: s.optional(s.boolean()),
  metadata: s.optional(s.lazy(() => fieldMetadataDtoSchema)),
};

export const fieldDtoFieldReferenceOptionsDtoInternalSchema: Schema<FieldDtoFieldReferenceOptionsDto> =
  s.object<FieldDtoFieldReferenceOptionsDto>(fieldDtoFieldReferenceOptionsDtoProperties, {
    additionalProperties: s.json(),
  });

export const fieldDtoFieldReferenceOptionsDtoSchema: Schema<FieldDtoFieldReferenceOptionsDto> = s.lazySchema(
  () =>
    s.object<FieldDtoFieldReferenceOptionsDto>(
      {
        ...fieldDtoFieldReferenceOptionsDtoProperties,
        createdAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
        updatedAt: s.optional(s.string().check(s.pattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))),
        displayName: s.optional(s.string().check(s.minLength(0), s.maxLength(256))),
        description: s.optional(s.string().check(s.minLength(0), s.maxLength(512))),
        linkedField: s.optional(s.lazy(() => fieldDtoFieldDtoFieldReferenceOptionsDtoSchema)),
        referenceOptions: s.optional(s.lazy(() => fieldReferenceOptionsDtoSchema)),
        lookupOptions: s.optional(s.lazy(() => fieldLookupOptionsDtoSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
