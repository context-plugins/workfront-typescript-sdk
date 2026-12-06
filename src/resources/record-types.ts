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
  cursorResponseRecordTypeDtoInternalSchema,
  type CursorResponseRecordTypeDto,
} from "../models/cursor-response-record-type-dto.js";
import {
  recordTypeBaseDtoInternalSchema,
  recordTypeBaseDtoSchema,
  type RecordTypeBaseDto,
} from "../models/record-type-base-dto.js";
import { recordTypeDtoSchema, type RecordTypeDto } from "../models/record-type-dto.js";
import { recordTypeDto2InternalSchema, type RecordTypeDto2 } from "../models/record-type-dto2.js";
import { v2ProblemDetailSchema, type V2ProblemDetail } from "../models/v2-problem-detail.js";
import type { Servers } from "../servers.js";

/**
 * Record Type Controller
 */
export class RecordTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create Record Type
   *
   * @remarks
   * Create a new record type in a workspace. Subject to limits: max 100 record types per workspace.
   *
   * @returns Created
   *
   * @throws {@link RecordTypes.CreateRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRecordType(
    request: RecordTypes.CreateRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordTypeDto2, RecordTypes.CreateRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/workspaces/{workspaceId}/record-types"),
        auth: noneAuth,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [{ name: "sectionIndex", value: request.sectionIndex, schema: s.defaulted(s.int(), 0) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordTypeBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordTypeDto2InternalSchema },
        errorFactory: RecordTypes.CreateRecordTypeError,
      },
      options,
    );
  }

  /**
   * Permanently delete record type
   *
   * @remarks
   * Delete a record type and all its associated data, fields, and records. This action is
   * irreversible.
   *
   * @returns No Content
   *
   * @throws {@link RecordTypes.DeleteRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecordType(
    request: RecordTypes.DeleteRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RecordTypes.DeleteRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/record-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RecordTypes.DeleteRecordTypeError,
      },
      options,
    );
  }

  /**
   * Detach record type from workspace
   *
   * @remarks
   * Remove a dynamic (global) record type usage from a workspace. The underlying global record type
   * and its data are preserved; only the workspace association is removed.
   *
   * @returns No Content
   *
   * @throws {@link RecordTypes.DetachRecordTypeFromWorkspaceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachRecordTypeFromWorkspace(
    request: RecordTypes.DetachRecordTypeFromWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RecordTypes.DetachRecordTypeFromWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/workspaces/{workspaceId}/record-types/{recordTypeId}/detach"),
        auth: noneAuth,
        pathParams: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "recordTypeId", value: request.recordTypeId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RecordTypes.DetachRecordTypeFromWorkspaceError,
      },
      options,
    );
  }

  /**
   * Get Global Record Types
   *
   * @remarks
   * Retrieve a cursor-paginated list of global record types available to attach to a specific
   * workspace.
   *
   * @returns OK
   *
   * @throws {@link RecordTypes.GetGlobalRecordTypesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGlobalRecordTypes(
    request: RecordTypes.GetGlobalRecordTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<CursorResponseRecordTypeDto, RecordTypes.GetGlobalRecordTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/workspaces/{workspaceId}/global-record-types"),
        auth: noneAuth,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cursorResponseRecordTypeDtoInternalSchema },
        errorFactory: RecordTypes.GetGlobalRecordTypesError,
      },
      options,
    );
  }

  /**
   * Get Record Type by ID
   *
   * @remarks
   * Retrieve a specific record type by its ID along with optional attributes.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecordType(
    request: RecordTypes.GetRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordTypeDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/record-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recordTypeDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Record Types of specified Workspace
   *
   * @remarks
   * Retrieve a list of record types associated with a specified workspace. If a user has view
   * access to workspaces, they gain visibility into all record types.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecordTypes(
    request: RecordTypes.GetRecordTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordTypeDto[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/record-types"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "workspaceId", value: request.workspaceId, schema: s.string() },
          { name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => recordTypeDtoSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Record Types by Workspace
   *
   * @remarks
   * Retrieve a cursor-paginated list of record types for a specific workspace.
   *
   * @returns OK
   *
   * @throws {@link RecordTypes.GetRecordTypesByWorkspaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecordTypesByWorkspace(
    request: RecordTypes.GetRecordTypesByWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<CursorResponseRecordTypeDto, RecordTypes.GetRecordTypesByWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/workspaces/{workspaceId}/record-types"),
        auth: noneAuth,
        pathParams: [{ name: "workspaceId", value: request.workspaceId, schema: s.string() }],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cursorResponseRecordTypeDtoInternalSchema },
        errorFactory: RecordTypes.GetRecordTypesByWorkspaceError,
      },
      options,
    );
  }

  /**
   * Get Record Type
   *
   * @remarks
   * Retrieve a record type by its ID.
   *
   * @returns OK
   *
   * @throws {@link RecordTypes.GetV2RecordTypesByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2RecordTypesById(
    request: RecordTypes.GetV2RecordTypesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordTypeDto2, RecordTypes.GetV2RecordTypesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/record-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "scopeWorkspaceId", value: request.scopeWorkspaceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recordTypeDto2InternalSchema },
        errorFactory: RecordTypes.GetV2RecordTypesByIdError,
      },
      options,
    );
  }

  /**
   * Patch Record Type
   *
   * @remarks
   * Partially update a record type using PATCH (merge-patch semantics). Only provided fields will
   * be updated; omitted fields remain unchanged.
   *
   * @returns OK
   *
   * @throws {@link RecordTypes.PatchRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchRecordType(
    request: RecordTypes.PatchRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordTypeDto2, RecordTypes.PatchRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/record-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "scopeWorkspaceId", value: request.scopeWorkspaceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordTypeDto2InternalSchema },
      },
      {
        success: { kind: "json", schema: recordTypeDto2InternalSchema },
        errorFactory: RecordTypes.PatchRecordTypeError,
      },
      options,
    );
  }

  /**
   * Update Record Type
   *
   * @remarks
   * Update an existing record type using PUT (full replacement). All fields not provided in the
   * request will be set to null.
   *
   * @returns OK
   *
   * @throws {@link RecordTypes.UpdateRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRecordType(
    request: RecordTypes.UpdateRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordTypeDto2, RecordTypes.UpdateRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/record-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "scopeWorkspaceId", value: request.scopeWorkspaceId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordTypeDto2InternalSchema },
      },
      {
        success: { kind: "json", schema: recordTypeDto2InternalSchema },
        errorFactory: RecordTypes.UpdateRecordTypeError,
      },
      options,
    );
  }
}

export namespace RecordTypes {
  export type CreateRecordTypeRequest = {
    /** ID of the workspace */
    workspaceId: string;
    /**
     * Zero-based index of the section to add the record type to. Defaults to 0 (first section).
     *
     * @default 0
     */
    sectionIndex?: number;
    body: RecordTypeBaseDto;
  };

  export const createRecordTypeRequestSchema: Schema<CreateRecordTypeRequest> = s.lazySchema(() =>
    s.object<CreateRecordTypeRequest>({
      workspaceId: s.string(),
      sectionIndex: s.defaulted(s.int().check(s.gte(0)), 0),
      body: recordTypeBaseDtoSchema,
    }),
  );

  export class CreateRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecordTypeError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DeleteRecordTypeRequest = {
    /** ID of the record type to be deleted */
    id: string;
  };

  export class DeleteRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecordTypeError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DetachRecordTypeFromWorkspaceRequest = {
    /** ID of the workspace */
    workspaceId: string;
    /** ID of the record type to detach */
    recordTypeId: string;
  };

  export class DetachRecordTypeFromWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachRecordTypeFromWorkspaceError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetGlobalRecordTypesRequest = {
    /** ID of the workspace */
    workspaceId: string;
    /** Cursor from the previous page response for fetching the next page */
    cursor?: string;
    /** Maximum number of items to return per page (1-100, default 20) @default 20 */
    limit?: number;
  };

  export const getGlobalRecordTypesRequestSchema: Schema<GetGlobalRecordTypesRequest> = s.lazySchema(() =>
    s.object<GetGlobalRecordTypesRequest>({
      workspaceId: s.string(),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
    }),
  );

  export class GetGlobalRecordTypesError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGlobalRecordTypesError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetRecordTypeRequest = {
    /** ID of the record type to be retrieved */
    id: string;
    /** List of attributes to be included in the response */
    attributes?: string[];
  };

  export type GetRecordTypesRequest = {
    /** ID of the workspace */
    workspaceId: string;
    /** List of attributes to be included in the response */
    attributes?: string[];
  };

  export type GetRecordTypesByWorkspaceRequest = {
    /** ID of the workspace */
    workspaceId: string;
    /** Cursor from the previous page response for fetching the next page */
    cursor?: string;
    /** Maximum number of items to return per page (1-100, default 20) @default 20 */
    limit?: number;
  };

  export const getRecordTypesByWorkspaceRequestSchema: Schema<GetRecordTypesByWorkspaceRequest> =
    s.lazySchema(() =>
      s.object<GetRecordTypesByWorkspaceRequest>({
        workspaceId: s.string(),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      }),
    );

  export class GetRecordTypesByWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecordTypesByWorkspaceError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetV2RecordTypesByIdRequest = {
    /** ID of the record type to be retrieved */
    id: string;
    /** ID of the workspace to scope dynamic field resolution for global/dynamic record types */
    scopeWorkspaceId?: string;
  };

  export class GetV2RecordTypesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2RecordTypesByIdError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PatchRecordTypeRequest = {
    /** ID of the record type to be patched */
    id: string;
    /**
     * For global record types, the workspace whose default-permission rule is set when
     * permissionSettings is provided. Defaults to the primary workspace; ignored for regular record
     * types.
     */
    scopeWorkspaceId?: string;
    body: RecordTypeDto2;
  };

  export class PatchRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchRecordTypeError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type UpdateRecordTypeRequest = {
    /** ID of the record type to be updated */
    id: string;
    /**
     * For global record types, the workspace whose default-permission rule is set when
     * permissionSettings is provided. Defaults to the primary workspace; ignored for regular record
     * types.
     */
    scopeWorkspaceId?: string;
    body: RecordTypeDto2;
  };

  export class UpdateRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRecordTypeError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }
}
