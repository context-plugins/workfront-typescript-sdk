import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeWorkfrontRecordTypesApiSchema,
  type TypeWorkfrontRecordTypesApi,
} from "./type-workfront-record-types-api.js";

/** Authorization subject reference (user, group, team, etc.) */
export type AuthzSubjectDtoV2 = {
  /** Type of the authorization subject */
  type?: TypeWorkfrontRecordTypesApi;
  /** ID of the authorization subject */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authzSubjectDtoV2Schema: Schema<AuthzSubjectDtoV2> = s.object<AuthzSubjectDtoV2>(
  {
    type: s.optional(s.lazy(() => typeWorkfrontRecordTypesApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
