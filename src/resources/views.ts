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
  cursorResponseViewDtoInternalSchema,
  type CursorResponseViewDto,
} from "../models/cursor-response-view-dto.js";
import { v2ProblemDetailSchema, type V2ProblemDetail } from "../models/v2-problem-detail.js";
import { viewDtoInternalSchema, type ViewDto } from "../models/view-dto.js";
import type { Servers } from "../servers.js";

/**
 * View management. Limits: max 100 personal views per record type; max 255 characters for view
 * name.
 */
export class Views {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create View
   *
   * @remarks
   * Create a new view for a record type. Subject to limits: max 100 personal views per record type.
   *
   * @returns Created
   *
   * @throws {@link Views.CreateViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createView(
    request: Views.CreateViewRequest,
    options?: RequestOptions,
  ): ApiPromise<ViewDto, Views.CreateViewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/views"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: viewDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: viewDtoInternalSchema },
        errorFactory: Views.CreateViewError,
      },
      options,
    );
  }

  /**
   * Delete View
   *
   * @remarks
   * Delete a view by its ID.
   *
   * @returns No Content
   *
   * @throws {@link Views.DeleteViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteView(
    request: Views.DeleteViewRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Views.DeleteViewError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/views/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Views.DeleteViewError,
      },
      options,
    );
  }

  /**
   * Get View
   *
   * @remarks
   * Retrieve a view by its ID.
   *
   * @returns OK
   *
   * @throws {@link Views.GetViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getView(request: Views.GetViewRequest, options?: RequestOptions): ApiPromise<ViewDto, Views.GetViewError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/views/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: viewDtoInternalSchema },
        errorFactory: Views.GetViewError,
      },
      options,
    );
  }

  /**
   * Get Views by Record Type
   *
   * @remarks
   * Retrieve a cursor-paginated list of views for a specific record type.
   *
   * @returns OK
   *
   * @throws {@link Views.GetViewsByRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getViewsByRecordType(
    request: Views.GetViewsByRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CursorResponseViewDto, Views.GetViewsByRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/views"),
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
        success: { kind: "json", schema: cursorResponseViewDtoInternalSchema },
        errorFactory: Views.GetViewsByRecordTypeError,
      },
      options,
    );
  }

  /**
   * Patch View
   *
   * @remarks
   * Partially update a view using PATCH (merge-patch semantics). Only provided fields will be
   * updated; omitted fields remain unchanged.
   *
   * @returns OK
   *
   * @throws {@link Views.PatchViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchView(
    request: Views.PatchViewRequest,
    options?: RequestOptions,
  ): ApiPromise<ViewDto, Views.PatchViewError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/views/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: viewDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: viewDtoInternalSchema },
        errorFactory: Views.PatchViewError,
      },
      options,
    );
  }

  /**
   * Update View
   *
   * @remarks
   * Update an existing view using PUT (full replacement). All fields not provided in the request
   * will be set to null.
   *
   * @returns OK
   *
   * @throws {@link Views.UpdateViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateView(
    request: Views.UpdateViewRequest,
    options?: RequestOptions,
  ): ApiPromise<ViewDto, Views.UpdateViewError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/views/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: viewDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: viewDtoInternalSchema },
        errorFactory: Views.UpdateViewError,
      },
      options,
    );
  }
}

export namespace Views {
  export type CreateViewRequest = {
    /** ID of the record type */
    recordTypeId: string;
    body: ViewDto;
  };

  export class CreateViewError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateViewError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DeleteViewRequest = {
    /** ID of the view to be deleted */
    id: string;
  };

  export class DeleteViewError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteViewError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetViewRequest = {
    /** ID of the view to be retrieved */
    id: string;
  };

  export class GetViewError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetViewError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetViewsByRecordTypeRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /** Cursor from the previous page response for fetching the next page */
    cursor?: string;
    /** Maximum number of items to return per page (1-100, default 20) @default 20 */
    limit?: number;
  };

  export const getViewsByRecordTypeRequestSchema: Schema<GetViewsByRecordTypeRequest> = s.lazySchema(() =>
    s.object<GetViewsByRecordTypeRequest>({
      recordTypeId: s.string(),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
    }),
  );

  export class GetViewsByRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetViewsByRecordTypeError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PatchViewRequest = {
    /** ID of the view to be patched */
    id: string;
    body: ViewDto;
  };

  export class PatchViewError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchViewError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type UpdateViewRequest = {
    /** ID of the view to be updated */
    id: string;
    body: ViewDto;
  };

  export class UpdateViewError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateViewError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }
}
