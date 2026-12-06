import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionGroupDtoSchema, type DirectionGroupDto } from "./direction-group-dto.js";

/** Grouping specification */
export type GroupDto = {
  /** ID or alias of the field to group by */
  fieldId: string;
  /** Sort direction for the grouped values (asc or desc). Defaults to asc if omitted. */
  direction?: DirectionGroupDto;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const groupDtoProperties: s.Shape<GroupDto> = {
  fieldId: s.string(),
  direction: s.optional(s.lazy(() => directionGroupDtoSchema)),
};

export const groupDtoInternalSchema: Schema<GroupDto> = s.object<GroupDto>(groupDtoProperties, {
  additionalProperties: s.json(),
});

export const groupDtoSchema: Schema<GroupDto> = s.lazySchema(() =>
  s.object<GroupDto>(
    {
      ...groupDtoProperties,
      fieldId: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
