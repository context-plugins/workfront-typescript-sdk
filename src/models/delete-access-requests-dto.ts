import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request body for dismissing access requests */
export type DeleteAccessRequestsDto = {
  /** IDs of access requests to dismiss */
  requestIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deleteAccessRequestsDtoProperties: s.Shape<DeleteAccessRequestsDto> = {
  requestIds: s.array(s.string()),
};

export const deleteAccessRequestsDtoInternalSchema: Schema<DeleteAccessRequestsDto> =
  s.object<DeleteAccessRequestsDto>(deleteAccessRequestsDtoProperties, { additionalProperties: s.json() });

export const deleteAccessRequestsDtoSchema: Schema<DeleteAccessRequestsDto> = s.lazySchema(() =>
  s.object<DeleteAccessRequestsDto>(
    {
      ...deleteAccessRequestsDtoProperties,
      requestIds: s.array(s.string()).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
