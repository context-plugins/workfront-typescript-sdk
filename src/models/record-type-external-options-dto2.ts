import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionSchema, type Connection } from "./connection.js";
import { objectEnumSchema, type ObjectEnum } from "./object-enum.js";

/** External options for external record types */
export type RecordTypeExternalOptionsDto2 = {
  /** External connection type */
  connection?: Connection;
  /** External object type */
  object?: ObjectEnum;
  /** Field mappings between external and internal fields */
  fields?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordTypeExternalOptionsDto2Schema: Schema<RecordTypeExternalOptionsDto2> =
  s.object<RecordTypeExternalOptionsDto2>(
    {
      connection: s.optional(s.lazy(() => connectionSchema)),
      object: s.optional(s.lazy(() => objectEnumSchema)),
      fields: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
