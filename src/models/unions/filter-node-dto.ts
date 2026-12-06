import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  filterConditionDtoInternalSchema,
  filterConditionDtoSchema,
  type FilterConditionDto,
} from "../filter-condition-dto.js";
import {
  filterGroupDtoInternalSchema,
  filterGroupDtoSchema,
  type FilterGroupDto,
} from "../filter-group-dto.js";

/** A node in the filter tree: either a leaf condition or a nested group */
export type FilterNodeDto = FilterConditionDto | FilterGroupDto;

export const filterNodeDtoInternalSchema: Schema<FilterNodeDto> = s.of<FilterNodeDto>(
  s.union([s.lazy(() => filterConditionDtoInternalSchema), s.lazy(() => filterGroupDtoInternalSchema)]),
);

export const filterNodeDtoSchema: Schema<FilterNodeDto> = s.lazySchema(() =>
  s.of<FilterNodeDto>(s.union([s.lazy(() => filterConditionDtoSchema), s.lazy(() => filterGroupDtoSchema)])),
);
