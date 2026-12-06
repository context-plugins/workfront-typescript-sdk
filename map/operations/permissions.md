<!-- Generated file — do not edit; regenerated with the SDK. -->

# Permissions — operations

Accessor: `client.permissions` · Source: `src/resources/permissions.ts` · 7 operations · Request and error types: namespace `Permissions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `workfront`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessRequest

- **Signature**: `createAccessRequest(request: Permissions.CreateAccessRequestRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Permissions.CreateAccessRequestError>`
- **Wire**: `POST /v2/permissions/{resourceType}/{resourceId}/requests`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.CreateAccessRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.CreateAccessRequestRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `body` | `body` | `CreateAccessRequestDto` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateAccessRequestDto` | `createAccessRequestDtoSchema` | `src/models/create-access-request-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### deleteAccessRequests

- **Signature**: `deleteAccessRequests(request: Permissions.DeleteAccessRequestsRequest, options?: RequestOptions): ApiPromise<undefined, Permissions.DeleteAccessRequestsError>`
- **Wire**: `DELETE /v2/permissions/{resourceType}/{resourceId}/requests`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.DeleteAccessRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.DeleteAccessRequestsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `body` | `body` | `DeleteAccessRequestsDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAccessRequestsDto` | `deleteAccessRequestsDtoSchema` | `src/models/delete-access-requests-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getAccessRequests

- **Signature**: `getAccessRequests(request: Permissions.GetAccessRequestsRequest, options?: RequestOptions): ApiPromise<AccessRequestDto[], Permissions.GetAccessRequestsError>`
- **Wire**: `GET /v2/permissions/{resourceType}/{resourceId}/requests`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AccessRequestDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.GetAccessRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.GetAccessRequestsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessRequestDto` | `accessRequestDtoSchema` | `src/models/access-request-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getInheritance

- **Signature**: `getInheritance(request: Permissions.GetInheritanceRequest, options?: RequestOptions): ApiPromise<InheritanceDto, Permissions.GetInheritanceError>`
- **Wire**: `GET /v2/permissions/{resourceType}/{resourceId}/inheritance`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InheritanceDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.GetInheritanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.GetInheritanceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InheritanceDto` | `inheritanceDtoSchema` | `src/models/inheritance-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getMembers

- **Signature**: `getMembers(request: Permissions.GetMembersRequest, options?: RequestOptions): ApiPromise<MemberPermissionDto[], Permissions.GetMembersError>`
- **Wire**: `GET /v2/permissions/{resourceType}/{resourceId}/members`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MemberPermissionDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.GetMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.GetMembersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MemberPermissionDto` | `memberPermissionDtoSchema` | `src/models/member-permission-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getMyPermissions

- **Signature**: `getMyPermissions(request: Permissions.GetMyPermissionsRequest, options?: RequestOptions): ApiPromise<PermissionDto, Permissions.GetMyPermissionsError>`
- **Wire**: `GET /v2/permissions/{resourceType}/{resourceId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PermissionDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.GetMyPermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.GetMyPermissionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PermissionDto` | `permissionDtoSchema` | `src/models/permission-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### updateMembers

- **Signature**: `updateMembers(request: Permissions.UpdateMembersRequest, options?: RequestOptions): ApiPromise<undefined, Permissions.UpdateMembersError>`
- **Wire**: `PATCH /v2/permissions/{resourceType}/{resourceId}/members`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Permissions.UpdateMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Permissions.UpdateMembersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |
| `resourceId` | `path` | `string` | yes |
| `body` | `body` | `UpdateMembersRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateMembersRequestDto` | `updateMembersRequestDtoSchema` | `src/models/update-members-request-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

