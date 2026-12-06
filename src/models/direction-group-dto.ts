import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sort direction for the grouped values (asc or desc). Defaults to asc if omitted. */
export const DirectionGroupDto = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type DirectionGroupDto = (typeof DirectionGroupDto)[keyof typeof DirectionGroupDto] | (string & {});

export const directionGroupDtoSchema: EnumSchema<DirectionGroupDto> =
  s.enumOf<DirectionGroupDto>(DirectionGroupDto);
