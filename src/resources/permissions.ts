import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { accessRequestDtoSchema, type AccessRequestDto } from "../models/access-request-dto.js";
import {
  createAccessRequestDtoInternalSchema,
  type CreateAccessRequestDto,
} from "../models/create-access-request-dto.js";
import {
  deleteAccessRequestsDtoInternalSchema,
  type DeleteAccessRequestsDto,
} from "../models/delete-access-requests-dto.js";
import { inheritanceDtoSchema, type InheritanceDto } from "../models/inheritance-dto.js";
import { memberPermissionDtoSchema, type MemberPermissionDto } from "../models/member-permission-dto.js";
import { permissionDtoSchema, type PermissionDto } from "../models/permission-dto.js";
import {
  updateMembersRequestDtoInternalSchema,
  type UpdateMembersRequestDto,
} from "../models/update-members-request-dto.js";
import { v2ProblemDetailSchema, type V2ProblemDetail } from "../models/v2-problem-detail.js";
import type { Servers } from "../servers.js";

/**
 * Resource permissions, member management, and access requests.
 */
export class Permissions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Request access to a resource
   *
   * @remarks
   * Creates or updates an access request for the current user on the given resource.
   *
   * @returns Created
   *
   * @throws {@link Permissions.CreateAccessRequestError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAccessRequest(
    request: Permissions.CreateAccessRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Permissions.CreateAccessRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}/requests"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createAccessRequestDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Permissions.CreateAccessRequestError,
      },
      options,
    );
  }

  /**
   * Dismiss access requests
   *
   * @remarks
   * Dismisses the specified access requests by ID. Requires MANAGE permission.
   *
   * @returns No Content
   *
   * @throws {@link Permissions.DeleteAccessRequestsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessRequests(
    request: Permissions.DeleteAccessRequestsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Permissions.DeleteAccessRequestsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}/requests"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deleteAccessRequestsDtoInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Permissions.DeleteAccessRequestsError,
      },
      options,
    );
  }

  /**
   * List pending access requests for a resource
   *
   * @remarks
   * Returns all pending access requests for the given resource. Requires MANAGE permission.
   *
   * @returns OK
   *
   * @throws {@link Permissions.GetAccessRequestsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccessRequests(
    request: Permissions.GetAccessRequestsRequest,
    options?: RequestOptions,
  ): ApiPromise<AccessRequestDto[], Permissions.GetAccessRequestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}/requests"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => accessRequestDtoSchema)) },
        errorFactory: Permissions.GetAccessRequestsError,
      },
      options,
    );
  }

  /**
   * Get inheritance setting for a record-type
   *
   * @remarks
   * Returns whether workspace members inherit their workspace-level access on the record type. Only
   * valid for record-types.
   *
   * @returns OK
   *
   * @throws {@link Permissions.GetInheritanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInheritance(
    request: Permissions.GetInheritanceRequest,
    options?: RequestOptions,
  ): ApiPromise<InheritanceDto, Permissions.GetInheritanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}/inheritance"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: inheritanceDtoSchema },
        errorFactory: Permissions.GetInheritanceError,
      },
      options,
    );
  }

  /**
   * Get all members and their roles for a resource
   *
   * @remarks
   * Lists all subjects (users, groups, teams) that have an explicit sharing relation on the
   * resource. Requires MANAGE permission.
   *
   * @returns OK
   *
   * @throws {@link Permissions.GetMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMembers(
    request: Permissions.GetMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<MemberPermissionDto[], Permissions.GetMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}/members"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => memberPermissionDtoSchema)) },
        errorFactory: Permissions.GetMembersError,
      },
      options,
    );
  }

  /**
   * Get current user's effective permissions on a resource
   *
   * @remarks
   * Returns the current user's effective canView, canEdit, canDelete, and canAdd flags for the
   * given resource.
   *
   * @returns OK
   *
   * @throws {@link Permissions.GetMyPermissionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMyPermissions(
    request: Permissions.GetMyPermissionsRequest,
    options?: RequestOptions,
  ): ApiPromise<PermissionDto, Permissions.GetMyPermissionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: permissionDtoSchema },
        errorFactory: Permissions.GetMyPermissionsError,
      },
      options,
    );
  }

  /**
   * Bulk grant, update, or revoke member permissions
   *
   * @remarks
   * Grants new roles, changes existing roles, or revokes access for the provided subjects. Requires
   * MANAGE permission.
   *
   * @returns No Content
   *
   * @throws {@link Permissions.UpdateMembersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMembers(
    request: Permissions.UpdateMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Permissions.UpdateMembersError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/permissions/{resourceType}/{resourceId}/members"),
        auth: noneAuth,
        pathParams: [
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          { name: "resourceId", value: request.resourceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateMembersRequestDtoInternalSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Permissions.UpdateMembersError,
      },
      options,
    );
  }
}

export namespace Permissions {
  export type CreateAccessRequestRequest = {
    /** Type of resource (workspaces, record-types, records, views) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
    body?: CreateAccessRequestDto;
  };

  export class CreateAccessRequestError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessRequestError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DeleteAccessRequestsRequest = {
    /** Type of resource (workspaces, record-types, records, views) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
    body: DeleteAccessRequestsDto;
  };

  export class DeleteAccessRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessRequestsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetAccessRequestsRequest = {
    /** Type of resource (workspaces, record-types, records, views) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
  };

  export class GetAccessRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccessRequestsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetInheritanceRequest = {
    /** Type of resource (must be record-types) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
  };

  export class GetInheritanceError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInheritanceError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetMembersRequest = {
    /** Type of resource (workspaces, record-types, records, views) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
  };

  export class GetMembersError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMembersError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetMyPermissionsRequest = {
    /** Type of resource (workspaces, record-types, records, views) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
  };

  export class GetMyPermissionsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMyPermissionsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type UpdateMembersRequest = {
    /** Type of resource (workspaces, record-types, records, views) */
    resourceType: string;
    /** ID of the resource */
    resourceId: string;
    body: UpdateMembersRequestDto;
  };

  export class UpdateMembersError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMembersError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }
}
