import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request body for creating an access request */
export type CreateAccessRequestDto = {
  /** Optional message to include with the access request */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createAccessRequestDtoProperties: s.Shape<CreateAccessRequestDto> = {
  message: s.optional(s.string()),
};

export const createAccessRequestDtoInternalSchema: Schema<CreateAccessRequestDto> =
  s.object<CreateAccessRequestDto>(createAccessRequestDtoProperties, { additionalProperties: s.json() });

export const createAccessRequestDtoSchema: Schema<CreateAccessRequestDto> = s.lazySchema(() =>
  s.object<CreateAccessRequestDto>(
    {
      ...createAccessRequestDtoProperties,
      message: s.optional(s.string().check(s.minLength(0), s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
