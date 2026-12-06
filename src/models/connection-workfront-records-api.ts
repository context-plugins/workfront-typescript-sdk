import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConnectionWorkfrontRecordsApi = {
  Workfront: "WORKFRONT",
  Aem: "AEM",
} as const;
export type ConnectionWorkfrontRecordsApi =
  | (typeof ConnectionWorkfrontRecordsApi)[keyof typeof ConnectionWorkfrontRecordsApi]
  | (string & {});

export const connectionWorkfrontRecordsApiSchema: EnumSchema<ConnectionWorkfrontRecordsApi> =
  s.enumOf<ConnectionWorkfrontRecordsApi>(ConnectionWorkfrontRecordsApi);
