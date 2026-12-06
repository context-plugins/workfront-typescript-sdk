import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sort direction (asc or desc). Defaults to asc if omitted. */
export const DirectionSortDto = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type DirectionSortDto = (typeof DirectionSortDto)[keyof typeof DirectionSortDto] | (string & {});

export const directionSortDtoSchema: EnumSchema<DirectionSortDto> =
  s.enumOf<DirectionSortDto>(DirectionSortDto);
