import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  cursorResponseFieldDtoInternalSchema,
  type CursorResponseFieldDto,
} from "../models/cursor-response-field-dto.js";
import { fieldDtoInternalSchema, type FieldDto } from "../models/field-dto.js";
import { v2ProblemDetailSchema, type V2ProblemDetail } from "../models/v2-problem-detail.js";
import type { Servers } from "../servers.js";

/**
 * Field management. Per-record-type quotas: max 500 fields total; max 20 PARAGRAPH (long-text)
 * fields; max 20 FORMULA fields; max 30 REFERENCE fields. Field display names must be unique within
 * a record type and capped at 256 characters. Formula expressions: max 50,000 characters; lookup
 * depth: max 5.
 */
export class Fields {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create Field
   *
   * @remarks
   * Create a new field in a record type. Subject to limits: max 500 fields per record type, max 20
   * long-text fields, max 20 formula fields, max 30 reference fields per record type.
   *
   * @returns Created
   *
   * @throws {@link Fields.CreateFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createField(
    request: Fields.CreateFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldDto, Fields.CreateFieldError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/fields"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: fieldDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: fieldDtoInternalSchema },
        errorFactory: Fields.CreateFieldError,
      },
      options,
    );
  }

  /**
   * Delete Field
   *
   * @remarks
   * Delete a field by its ID.
   *
   * @returns No Content
   *
   * @throws {@link Fields.DeleteFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteField(
    request: Fields.DeleteFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Fields.DeleteFieldError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/fields/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Fields.DeleteFieldError,
      },
      options,
    );
  }

  /**
   * Get Field
   *
   * @remarks
   * Retrieve a field by its ID.
   *
   * @returns OK
   *
   * @throws {@link Fields.GetFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getField(
    request: Fields.GetFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldDto, Fields.GetFieldError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/fields/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fieldDtoInternalSchema },
        errorFactory: Fields.GetFieldError,
      },
      options,
    );
  }

  /**
   * Get Fields by Record Type
   *
   * @remarks
   * Retrieve a cursor-paginated list of fields for a specific record type.
   *
   * @returns OK
   *
   * @throws {@link Fields.GetFieldsByRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFieldsByRecordType(
    request: Fields.GetFieldsByRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CursorResponseFieldDto, Fields.GetFieldsByRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/fields"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cursorResponseFieldDtoInternalSchema },
        errorFactory: Fields.GetFieldsByRecordTypeError,
      },
      options,
    );
  }

  /**
   * Patch Field
   *
   * @remarks
   * Partially update a field using PATCH (merge-patch semantics). Only provided fields will be
   * updated; omitted fields remain unchanged.
   *
   * @returns OK
   *
   * @throws {@link Fields.PatchFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchField(
    request: Fields.PatchFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldDto, Fields.PatchFieldError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/fields/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: fieldDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: fieldDtoInternalSchema },
        errorFactory: Fields.PatchFieldError,
      },
      options,
    );
  }

  /**
   * Update Field
   *
   * @remarks
   * Update an existing field using PUT (full replacement). All fields not provided in the request
   * will be set to null.
   *
   * @returns OK
   *
   * @throws {@link Fields.UpdateFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateField(
    request: Fields.UpdateFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<FieldDto, Fields.UpdateFieldError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/fields/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: fieldDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: fieldDtoInternalSchema },
        errorFactory: Fields.UpdateFieldError,
      },
      options,
    );
  }
}

export namespace Fields {
  export type CreateFieldRequest = {
    /** ID of the record type */
    recordTypeId: string;
    body: FieldDto;
  };

  export class CreateFieldError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFieldError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DeleteFieldRequest = {
    /** ID of the field to be deleted */
    id: string;
  };

  export class DeleteFieldError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFieldError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetFieldRequest = {
    /** ID of the field to be retrieved */
    id: string;
  };

  export class GetFieldError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFieldError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetFieldsByRecordTypeRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /** Cursor from the previous page response for fetching the next page */
    cursor?: string;
    /** Maximum number of items to return per page (1-100, default 20) @default 20 */
    limit?: number;
  };

  export const getFieldsByRecordTypeRequestSchema: Schema<GetFieldsByRecordTypeRequest> = s.lazySchema(() =>
    s.object<GetFieldsByRecordTypeRequest>({
      recordTypeId: s.string(),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
    }),
  );

  export class GetFieldsByRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFieldsByRecordTypeError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PatchFieldRequest = {
    /** ID of the field to be patched */
    id: string;
    body: FieldDto;
  };

  export class PatchFieldError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchFieldError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type UpdateFieldRequest = {
    /** ID of the field to be updated */
    id: string;
    body: FieldDto;
  };

  export class UpdateFieldError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFieldError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }
}
