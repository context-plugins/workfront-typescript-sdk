import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the authorization subject */
export const TypeWorkfrontRecordTypesApi = {
  MaestroWorkspace: "maestro/workspace",
  MaestroPublicWorkspace: "maestro/public_workspace",
  MaestroRecordtype: "maestro/recordtype",
  MaestroRecord: "maestro/record",
  RedrockUser: "redrock/user",
  RedrockGroup: "redrock/group",
  RedrockCmpy: "redrock/cmpy",
  RedrockCust: "redrock/cust",
  RedrockTeamob: "redrock/teamob",
  RedrockRole: "redrock/role",
  ImsUser: "ims/user",
  Member: "member",
  Groupmember: "groupmember",
  MaestroView: "maestro/view",
  MaestroDynamicRecordtype: "maestro/dynamic_recordtype",
  MaestroField: "maestro/field",
} as const;
export type TypeWorkfrontRecordTypesApi =
  | (typeof TypeWorkfrontRecordTypesApi)[keyof typeof TypeWorkfrontRecordTypesApi]
  | (string & {});

export const typeWorkfrontRecordTypesApiSchema: EnumSchema<TypeWorkfrontRecordTypesApi> =
  s.enumOf<TypeWorkfrontRecordTypesApi>(TypeWorkfrontRecordTypesApi);
