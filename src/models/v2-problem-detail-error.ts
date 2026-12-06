import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { v2FieldErrorSchema, type V2FieldError } from "./v2-field-error.js";

/** RFC 7807 Problem Details error response for V2 endpoints. */
export type V2ProblemDetailError = {
  /**
   * Short, human-readable summary of the error type. Same for all occurrences of the same error.
   */
  title: string;
  /** HTTP status code of the response. */
  status: number;
  /** Human-readable, resource-specific explanation of this error occurrence. Always English. */
  detail: string;
  /** Machine-readable error code (enum name). */
  errorCode: string;
  /** Named parameters used to compose the detail message. Values are always strings. */
  messageArguments?: Record<string, string>;
  /** Request correlation ID for tracing and support. */
  requestId: string;
  /**
   * Field-level or per-item error details. Present for validation, business-rule, or batch
   * failures.
   */
  errors?: V2FieldError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ProblemDetailErrorSchema: Schema<V2ProblemDetailError> = s.object<V2ProblemDetailError>(
  {
    title: s.string(),
    status: s.int(),
    detail: s.string(),
    errorCode: s.string(),
    messageArguments: s.optional(s.record(s.string(), s.string())),
    requestId: s.string(),
    errors: s.optional(s.array(s.lazy(() => v2FieldErrorSchema))),
  },
  { additionalProperties: s.json() },
);
