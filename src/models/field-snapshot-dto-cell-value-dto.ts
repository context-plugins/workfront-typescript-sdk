import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldDateOptionsDtoFieldSnapshotDtoSchema,
  type FieldDateOptionsDtoFieldSnapshotDto,
} from "./field-date-options-dto-field-snapshot-dto.js";
import {
  fieldNumberOptionsDtoFieldSnapshotDtoSchema,
  type FieldNumberOptionsDtoFieldSnapshotDto,
} from "./field-number-options-dto-field-snapshot-dto.js";
import { fieldOptionDtoSchema, type FieldOptionDto } from "./field-option-dto.js";
import {
  fieldUserOptionsDtoFieldSnapshotDtoSchema,
  type FieldUserOptionsDtoFieldSnapshotDto,
} from "./field-user-options-dto-field-snapshot-dto.js";

/** Snapshot of the field metadata at the time of the change */
export type FieldSnapshotDtoCellValueDto = {
  /** ID of the field */
  id?: string;
  /** Type of the field */
  type?: string;
  /** Display name of the field */
  displayName?: string;
  /** Description of the field */
  description?: string;
  /** Whether the field has a configuration error */
  hasError?: boolean;
  /** Options for single-select or multi-select fields */
  options?: FieldOptionDto[];
  /** Date-specific configuration options */
  dateOptions?: FieldDateOptionsDtoFieldSnapshotDto;
  /** Number-specific configuration options */
  numberOptions?: FieldNumberOptionsDtoFieldSnapshotDto;
  /** User-specific configuration options */
  userOptions?: FieldUserOptionsDtoFieldSnapshotDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSnapshotDtoCellValueDtoSchema: Schema<FieldSnapshotDtoCellValueDto> =
  s.object<FieldSnapshotDtoCellValueDto>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.string()),
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      hasError: s.optional(s.boolean()),
      options: s.optional(s.array(s.lazy(() => fieldOptionDtoSchema))),
      dateOptions: s.optional(s.lazy(() => fieldDateOptionsDtoFieldSnapshotDtoSchema)),
      numberOptions: s.optional(s.lazy(() => fieldNumberOptionsDtoFieldSnapshotDtoSchema)),
      userOptions: s.optional(s.lazy(() => fieldUserOptionsDtoFieldSnapshotDtoSchema)),
    },
    { additionalProperties: s.json() },
  );
