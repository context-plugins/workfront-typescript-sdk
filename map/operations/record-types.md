<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecordTypes — operations

Accessor: `client.recordTypes` · Source: `src/resources/record-types.ts` · 10 operations · Request and error types: namespace `RecordTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `workfront`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRecordType

- **Signature**: `createRecordType(request: RecordTypes.CreateRecordTypeRequest, options?: RequestOptions): ApiPromise<RecordTypeDto2, RecordTypes.CreateRecordTypeError>`
- **Wire**: `POST /v2/workspaces/{workspaceId}/record-types`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordTypeDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.CreateRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.CreateRecordTypeRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes | — |
| `sectionIndex` | `query` | `number` | no | `0` |
| `body` | `body` | `RecordTypeBaseDto` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeBaseDto` | `recordTypeBaseDtoSchema` | `src/models/record-type-base-dto.ts` |
| `RecordTypeDto2` | `recordTypeDto2Schema` | `src/models/record-type-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### deleteRecordType

- **Signature**: `deleteRecordType(request: RecordTypes.DeleteRecordTypeRequest, options?: RequestOptions): ApiPromise<undefined, RecordTypes.DeleteRecordTypeError>`
- **Wire**: `DELETE /v2/record-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.DeleteRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.DeleteRecordTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### detachRecordTypeFromWorkspace

- **Signature**: `detachRecordTypeFromWorkspace(request: RecordTypes.DetachRecordTypeFromWorkspaceRequest, options?: RequestOptions): ApiPromise<undefined, RecordTypes.DetachRecordTypeFromWorkspaceError>`
- **Wire**: `POST /v2/workspaces/{workspaceId}/record-types/{recordTypeId}/detach`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.DetachRecordTypeFromWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.DetachRecordTypeFromWorkspaceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes |
| `recordTypeId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getGlobalRecordTypes

- **Signature**: `getGlobalRecordTypes(request: RecordTypes.GetGlobalRecordTypesRequest, options?: RequestOptions): ApiPromise<CursorResponseRecordTypeDto, RecordTypes.GetGlobalRecordTypesError>`
- **Wire**: `GET /v2/workspaces/{workspaceId}/global-record-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CursorResponseRecordTypeDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.GetGlobalRecordTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.GetGlobalRecordTypesRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CursorResponseRecordTypeDto` | `cursorResponseRecordTypeDtoSchema` | `src/models/cursor-response-record-type-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getRecordType

- **Signature**: `getRecordType(request: RecordTypes.GetRecordTypeRequest, options?: RequestOptions): ApiPromise<RecordTypeDto, ApiError>`
- **Wire**: `GET /v1/record-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordTypeDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RecordTypes.GetRecordTypeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `attributes` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeDto` | `recordTypeDtoSchema` | `src/models/record-type-dto.ts` |

### getRecordTypes

- **Signature**: `getRecordTypes(request: RecordTypes.GetRecordTypesRequest, options?: RequestOptions): ApiPromise<RecordTypeDto[], ApiError>`
- **Wire**: `GET /v1/record-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordTypeDto[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `RecordTypes.GetRecordTypesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceId` | `query` | `string` | yes |
| `attributes` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeDto` | `recordTypeDtoSchema` | `src/models/record-type-dto.ts` |

### getRecordTypesByWorkspace

- **Signature**: `getRecordTypesByWorkspace(request: RecordTypes.GetRecordTypesByWorkspaceRequest, options?: RequestOptions): ApiPromise<CursorResponseRecordTypeDto, RecordTypes.GetRecordTypesByWorkspaceError>`
- **Wire**: `GET /v2/workspaces/{workspaceId}/record-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CursorResponseRecordTypeDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.GetRecordTypesByWorkspaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.GetRecordTypesByWorkspaceRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `workspaceId` | `path` | `string` | yes | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CursorResponseRecordTypeDto` | `cursorResponseRecordTypeDtoSchema` | `src/models/cursor-response-record-type-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getV2RecordTypesById

- **Signature**: `getV2RecordTypesById(request: RecordTypes.GetV2RecordTypesByIdRequest, options?: RequestOptions): ApiPromise<RecordTypeDto2, RecordTypes.GetV2RecordTypesByIdError>`
- **Wire**: `GET /v2/record-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordTypeDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.GetV2RecordTypesByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.GetV2RecordTypesByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `scopeWorkspaceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeDto2` | `recordTypeDto2Schema` | `src/models/record-type-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### patchRecordType

- **Signature**: `patchRecordType(request: RecordTypes.PatchRecordTypeRequest, options?: RequestOptions): ApiPromise<RecordTypeDto2, RecordTypes.PatchRecordTypeError>`
- **Wire**: `PATCH /v2/record-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordTypeDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.PatchRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.PatchRecordTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `scopeWorkspaceId` | `query` | `string` | no |
| `body` | `body` | `RecordTypeDto2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeDto2` | `recordTypeDto2Schema` | `src/models/record-type-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### updateRecordType

- **Signature**: `updateRecordType(request: RecordTypes.UpdateRecordTypeRequest, options?: RequestOptions): ApiPromise<RecordTypeDto2, RecordTypes.UpdateRecordTypeError>`
- **Wire**: `PUT /v2/record-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordTypeDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `RecordTypes.UpdateRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecordTypes.UpdateRecordTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `scopeWorkspaceId` | `query` | `string` | no |
| `body` | `body` | `RecordTypeDto2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeDto2` | `recordTypeDto2Schema` | `src/models/record-type-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

