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
  cursorResponseWorkspaceDtoInternalSchema,
  type CursorResponseWorkspaceDto,
} from "../models/cursor-response-workspace-dto.js";
import { v2ProblemDetailSchema, type V2ProblemDetail } from "../models/v2-problem-detail.js";
import { workspaceBaseDtoInternalSchema, type WorkspaceBaseDto } from "../models/workspace-base-dto.js";
import { workspaceDtoSchema, type WorkspaceDto } from "../models/workspace-dto.js";
import { workspaceListDtoSchema, type WorkspaceListDto } from "../models/workspace-list-dto.js";
import type { Servers } from "../servers.js";

/**
 * Workspace Controller
 */
export class Workspaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Create Workspace
   *
   * @remarks
   * Create a new workspace.
   *
   * @returns Created
   *
   * @throws {@link Workspaces.CreateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWorkspace(
    request: Workspaces.CreateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspaceBaseDto, Workspaces.CreateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/workspaces"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspaceBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: workspaceBaseDtoInternalSchema },
        errorFactory: Workspaces.CreateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Delete Workspace
   *
   * @remarks
   * Delete a workspace by its ID.
   *
   * @returns No Content
   *
   * @throws {@link Workspaces.DeleteWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWorkspace(
    request: Workspaces.DeleteWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Workspaces.DeleteWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/workspaces/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Workspaces.DeleteWorkspaceError,
      },
      options,
    );
  }

  /**
   * Get All Workspaces
   *
   * @remarks
   * Retrieve a cursor-paginated list of all workspaces.
   *
   * @returns OK
   *
   * @throws {@link Workspaces.GetV2WorkspacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2Workspaces(
    request: Workspaces.GetV2WorkspacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CursorResponseWorkspaceDto, Workspaces.GetV2WorkspacesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/workspaces"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cursorResponseWorkspaceDtoInternalSchema },
        errorFactory: Workspaces.GetV2WorkspacesError,
      },
      options,
    );
  }

  /**
   * Get Workspace
   *
   * @remarks
   * Retrieve a workspace by its ID.
   *
   * @returns OK
   *
   * @throws {@link Workspaces.GetV2WorkspacesByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2WorkspacesById(
    request: Workspaces.GetV2WorkspacesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspaceBaseDto, Workspaces.GetV2WorkspacesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/workspaces/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspaceBaseDtoInternalSchema },
        errorFactory: Workspaces.GetV2WorkspacesByIdError,
      },
      options,
    );
  }

  /**
   * Get Workspace
   *
   * @remarks
   * Retrieve a workspace by its ID along with optional attributes.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkspace(
    request: Workspaces.GetWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspaceDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/workspaces/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspaceDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get All Workspaces
   *
   * @remarks
   * Retrieve a list of all workspaces along with optional attributes.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWorkspaces(
    request: Workspaces.GetWorkspacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<WorkspaceListDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/workspaces"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: workspaceListDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Patch Workspace
   *
   * @remarks
   * Partially update a workspace using PATCH (merge-patch semantics). Only provided fields will be
   * updated; omitted fields remain unchanged.
   *
   * @returns OK
   *
   * @throws {@link Workspaces.PatchWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchWorkspace(
    request: Workspaces.PatchWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspaceBaseDto, Workspaces.PatchWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/workspaces/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspaceBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: workspaceBaseDtoInternalSchema },
        errorFactory: Workspaces.PatchWorkspaceError,
      },
      options,
    );
  }

  /**
   * Update Workspace
   *
   * @remarks
   * Update an existing workspace using PUT (full replacement). All fields not provided in the
   * request will be set to null.
   *
   * @returns OK
   *
   * @throws {@link Workspaces.UpdateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWorkspace(
    request: Workspaces.UpdateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<WorkspaceBaseDto, Workspaces.UpdateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/workspaces/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: workspaceBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: workspaceBaseDtoInternalSchema },
        errorFactory: Workspaces.UpdateWorkspaceError,
      },
      options,
    );
  }
}

export namespace Workspaces {
  export type CreateWorkspaceRequest = {
    body: WorkspaceBaseDto;
  };

  export class CreateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DeleteWorkspaceRequest = {
    /** ID of the workspace to be deleted */
    id: string;
  };

  export class DeleteWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetV2WorkspacesRequest = {
    /** Cursor from the previous page response for fetching the next page */
    cursor?: string;
    /** Maximum number of items to return per page (1-50, default 20) @default 20 */
    limit?: number;
  };

  export const getV2WorkspacesRequestSchema: Schema<GetV2WorkspacesRequest> = s.lazySchema(() =>
    s.object<GetV2WorkspacesRequest>({
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class GetV2WorkspacesError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2WorkspacesError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetV2WorkspacesByIdRequest = {
    /** ID of the workspace to be retrieved */
    id: string;
  };

  export class GetV2WorkspacesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2WorkspacesByIdError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetWorkspaceRequest = {
    /** ID of the workspace to be retrieved */
    id: string;
    /** List of attributes to be included in the response */
    attributes?: string[];
  };

  export type GetWorkspacesRequest = {
    /** List of attributes to be included in the response */
    attributes?: string[];
  };

  export type PatchWorkspaceRequest = {
    /** ID of the workspace to be patched */
    id: string;
    body: WorkspaceBaseDto;
  };

  export class PatchWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchWorkspaceError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type UpdateWorkspaceRequest = {
    /** ID of the workspace to be updated */
    id: string;
    body: WorkspaceBaseDto;
  };

  export class UpdateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }
}
