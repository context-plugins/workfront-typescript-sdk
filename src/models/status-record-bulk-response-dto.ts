import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Overall bulk operation status. */
export const StatusRecordBulkResponseDto = {
  Success: "success",
  Partial: "partial",
  Failed: "failed",
} as const;
export type StatusRecordBulkResponseDto =
  | (typeof StatusRecordBulkResponseDto)[keyof typeof StatusRecordBulkResponseDto]
  | (string & {});

export const statusRecordBulkResponseDtoSchema: EnumSchema<StatusRecordBulkResponseDto> =
  s.enumOf<StatusRecordBulkResponseDto>(StatusRecordBulkResponseDto);
