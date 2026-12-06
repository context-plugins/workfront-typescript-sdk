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

/** A leaf filter condition applied to a single field */
export type FilterConditionDto = {
  /** Logical operator to combine conditions */
  operator: FilterOperatorVariantZxbnio;
  /** List of filter nodes: leaf conditions or nested groups */
  conditions: FilterNodeDto[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const filterConditionDtoProperties: s.Shape<FilterConditionDto> = {
  operator: filterOperatorVariantZxbnioSchema,
  conditions: s.array(s.lazy(() => filterNodeDtoInternalSchema)),
  fieldId: s.string(),
  condition: filterConditionVariantOffuqrSchema,
  value: s.optional(s.unknown()),
  matchExternalId: s.optional(s.boolean()),
};

export const filterConditionDtoInternalSchema: Schema<FilterConditionDto> = s.object<FilterConditionDto>(
  filterConditionDtoProperties,
  { additionalProperties: s.json() },
);

export const filterConditionDtoSchema: Schema<FilterConditionDto> = s.lazySchema(() =>
  s.object<FilterConditionDto>(
    {
      ...filterConditionDtoProperties,
      conditions: s.array(s.lazy(() => filterNodeDtoSchema)).check(s.minLength(1)),
      fieldId: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
