import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** External connection type */
export const Connection = {
  Workfront: "WORKFRONT",
  Brand: "BRAND",
  Aem: "AEM",
  Intake: "INTAKE",
} as const;
export type Connection = (typeof Connection)[keyof typeof Connection] | (string & {});

export const connectionSchema: EnumSchema<Connection> = s.enumOf<Connection>(Connection);
