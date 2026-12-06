import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  requesterDtoAccessRequestDtoSchema,
  type RequesterDtoAccessRequestDto,
} from "./requester-dto-access-request-dto.js";

/** A pending access request for a resource */
export type AccessRequestDto = {
  /** Unique identifier of the access request */
  id?: string;
  /** Optional message from the requester */
  message?: string;
  /** User who submitted the request */
  requester?: RequesterDtoAccessRequestDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessRequestDtoSchema: Schema<AccessRequestDto> = s.object<AccessRequestDto>(
  {
    id: s.optional(s.string()),
    message: s.optional(s.string()),
    requester: s.optional(s.lazy(() => requesterDtoAccessRequestDtoSchema)),
  },
  { additionalProperties: s.json() },
);
