import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSortDtoSchema, type DirectionSortDto } from "./direction-sort-dto.js";

/** Sort specification */
export type SortDto = {
  /** ID or alias of the field to sort by */
  fieldId: string;
  /** Sort direction (asc or desc). Defaults to asc if omitted. */
  direction?: DirectionSortDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sortDtoProperties: s.Shape<SortDto> = {
  fieldId: s.string(),
  direction: s.optional(s.lazy(() => directionSortDtoSchema)),
};

export const sortDtoInternalSchema: Schema<SortDto> = s.object<SortDto>(sortDtoProperties, {
  additionalProperties: s.json(),
});

export const sortDtoSchema: Schema<SortDto> = s.lazySchema(() =>
  s.object<SortDto>(
    {
      ...sortDtoProperties,
      fieldId: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
