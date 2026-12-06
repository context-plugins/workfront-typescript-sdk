import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionWorkfrontRecordsApiSchema,
  type ConnectionWorkfrontRecordsApi,
} from "./connection-workfront-records-api.js";
import {
  objectWorkfrontRecordsApiSchema,
  type ObjectWorkfrontRecordsApi,
} from "./object-workfront-records-api.js";

export type RecordExternalOptions = {
  connection?: ConnectionWorkfrontRecordsApi;
  object?: ObjectWorkfrontRecordsApi;
  externalId?: string;
  connectionOptions?: Record<string, Record<string, unknown>>;
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordExternalOptionsSchema: Schema<RecordExternalOptions> = s.object<RecordExternalOptions>(
  {
    connection: s.optional(s.lazy(() => connectionWorkfrontRecordsApiSchema)),
    object: s.optional(s.lazy(() => objectWorkfrontRecordsApiSchema)),
    externalId: s.optional(s.string()),
    connectionOptions: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
    link: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
