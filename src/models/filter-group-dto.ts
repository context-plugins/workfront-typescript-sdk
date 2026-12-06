import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  filterConditionVariantOffuqrSchema,
  type FilterConditionVariantOffuqr,
} from "./filter-condition-variant-offuqr.js";
import {
  filterOperatorVariantZxbnioSchema,
  type FilterOperatorVariantZxbnio,
} from "./filter-operator-variant-zxbnio.js";
import {
  filterNodeDtoInternalSchema,
  filterNodeDtoSchema,
  type FilterNodeDto,
} from "./unions/filter-node-dto.js";

/**
 * A group of filter conditions combined with a logical operator (AND/OR). Supports recursive
 * nesting for complex filter logic.
 */
export type FilterGroupDto = {
  /** ID or alias of the field to filter on */
  fieldId: string;
  /** Filter condition to apply */
  condition: FilterConditionVariantOffuqr;
  /**
   * Value to compare against. Omit for unary conditions (IS_EMPTY, IS_NOT_EMPTY). Use an array for
   * range conditions (IS_BETWEEN) or multi-value conditions (IS_ANY_OF). For People fields (USER,
   * CREATED_BY, UPDATED_BY, APPROVED_BY), by default plain string values are interpreted as Adobe
   * IMS user IDs when the customer is IMS-migrated; otherwise they are interpreted as Workfront
   * user IDs. To explicitly set the ID type and avoid ambiguity, pass a typed object such as
   * {"id":"63e3b13000078c1795146248182d15dc","idType":"WF"} (use "idType":"IMS" for Adobe IMS IDs).
   */
  value?: unknown;
  /**
   * When true, values for REFERENCE fields are treated as external connection IDs and resolved to
   * internal record IDs before the search executes. Only valid for external REFERENCE fields
   * (isExternal=true).
   */
  matchExternalId?: boolean;
  /** Logical operator to combine conditions */
  operator: FilterOperatorVariantZxbnio;
  /** List of filter nodes: leaf conditions or nested groups */
  conditions: FilterNodeDto[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const filterGroupDtoProperties: s.Shape<FilterGroupDto> = {
  fieldId: s.string(),
  condition: filterConditionVariantOffuqrSchema,
  value: s.optional(s.unknown()),
  matchExternalId: s.optional(s.boolean()),
  operator: filterOperatorVariantZxbnioSchema,
  conditions: s.array(s.lazy(() => filterNodeDtoInternalSchema)),
};

export const filterGroupDtoInternalSchema: Schema<FilterGroupDto> = s.object<FilterGroupDto>(
  filterGroupDtoProperties,
  { additionalProperties: s.json() },
);

export const filterGroupDtoSchema: Schema<FilterGroupDto> = s.lazySchema(() =>
  s.object<FilterGroupDto>(
    {
      ...filterGroupDtoProperties,
      fieldId: s.string().check(s.minLength(1)),
      conditions: s.array(s.lazy(() => filterNodeDtoSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
