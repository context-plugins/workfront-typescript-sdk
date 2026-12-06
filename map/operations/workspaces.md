<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workspaces — operations

Accessor: `client.workspaces` · Source: `src/resources/workspaces.ts` · 8 operations · Request and error types: namespace `Workspaces`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `workfront`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkspace

- **Signature**: `createWorkspace(request: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspaceBaseDto, Workspaces.CreateWorkspaceError>`
- **Wire**: `POST /v2/workspaces`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WorkspaceBaseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Workspaces.CreateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.CreateWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `WorkspaceBaseDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspaceBaseDto` | `workspaceBaseDtoSchema` | `src/models/workspace-base-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### deleteWorkspace

- **Signature**: `deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise<undefined, Workspaces.DeleteWorkspaceError>`
- **Wire**: `DELETE /v2/workspaces/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Workspaces.DeleteWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.DeleteWorkspaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getV2Workspaces

- **Signature**: `getV2Workspaces(request?: Workspaces.GetV2WorkspacesRequest, options?: RequestOptions): ApiPromise<CursorResponseWorkspaceDto, Workspaces.GetV2WorkspacesError>`
- **Wire**: `GET /v2/workspaces`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CursorResponseWorkspaceDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Workspaces.GetV2WorkspacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetV2WorkspacesRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CursorResponseWorkspaceDto` | `cursorResponseWorkspaceDtoSchema` | `src/models/cursor-response-workspace-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getV2WorkspacesById

- **Signature**: `getV2WorkspacesById(request: Workspaces.GetV2WorkspacesByIdRequest, options?: RequestOptions): ApiPromise<WorkspaceBaseDto, Workspaces.GetV2WorkspacesByIdError>`
- **Wire**: `GET /v2/workspaces/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspaceBaseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Workspaces.GetV2WorkspacesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.GetV2WorkspacesByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspaceBaseDto` | `workspaceBaseDtoSchema` | `src/models/workspace-base-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getWorkspace

- **Signature**: `getWorkspace(request: Workspaces.GetWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspaceDto, ApiError>`
- **Wire**: `GET /v1/workspaces/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspaceDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Workspaces.GetWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `attributes` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspaceDto` | `workspaceDtoSchema` | `src/models/workspace-dto.ts` |

### getWorkspaces

- **Signature**: `getWorkspaces(request?: Workspaces.GetWorkspacesRequest, options?: RequestOptions): ApiPromise<WorkspaceListDto, ApiError>`
- **Wire**: `GET /v1/workspaces`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WorkspaceListDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Workspaces.GetWorkspacesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `attributes` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspaceListDto` | `workspaceListDtoSchema` | `src/models/workspace-list-dto.ts` |

### patchWorkspace

- **Signature**: `patchWorkspace(request: Workspaces.PatchWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspaceBaseDto, Workspaces.PatchWorkspaceError>`
- **Wire**: `PATCH /v2/workspaces/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WorkspaceBaseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Workspaces.PatchWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.PatchWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `WorkspaceBaseDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspaceBaseDto` | `workspaceBaseDtoSchema` | `src/models/workspace-base-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### updateWorkspace

- **Signature**: `updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise<WorkspaceBaseDto, Workspaces.UpdateWorkspaceError>`
- **Wire**: `PUT /v2/workspaces/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WorkspaceBaseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Workspaces.UpdateWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workspaces.UpdateWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `WorkspaceBaseDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspaceBaseDto` | `workspaceBaseDtoSchema` | `src/models/workspace-base-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

