import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Set wildcard access mode for a record. Only valid for records. */
export const Wildcard = {
  SelectedUsersOnly: "SELECTED_USERS_ONLY",
  EveryoneInWorkspace: "EVERYONE_IN_WORKSPACE",
} as const;
export type Wildcard = (typeof Wildcard)[keyof typeof Wildcard] | (string & {});

export const wildcardSchema: EnumSchema<Wildcard> = s.enumOf<Wildcard>(Wildcard);
