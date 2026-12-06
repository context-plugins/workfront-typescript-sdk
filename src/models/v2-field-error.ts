import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Field-level error detail used in validation errors and per-item batch failures. */
export type V2FieldError = {
  /** Name of the field or path that caused the error. */
  field?: string;
  /** Human-readable explanation of the error for this field. */
  message?: string;
  /** Machine-readable code identifying the validation rule that failed. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2FieldErrorSchema: Schema<V2FieldError> = s.object<V2FieldError>(
  {
    field: s.optional(s.string()),
    message: s.optional(s.string()),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
