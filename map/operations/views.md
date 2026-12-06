<!-- Generated file — do not edit; regenerated with the SDK. -->

# Views — operations

Accessor: `client.views` · Source: `src/resources/views.ts` · 6 operations · Request and error types: namespace `Views`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `workfront`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createView

- **Signature**: `createView(request: Views.CreateViewRequest, options?: RequestOptions): ApiPromise<ViewDto, Views.CreateViewError>`
- **Wire**: `POST /v2/record-types/{recordTypeId}/views`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ViewDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Views.CreateViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Views.CreateViewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes |
| `body` | `body` | `ViewDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewDto` | `viewDtoSchema` | `src/models/view-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### deleteView

- **Signature**: `deleteView(request: Views.DeleteViewRequest, options?: RequestOptions): ApiPromise<undefined, Views.DeleteViewError>`
- **Wire**: `DELETE /v2/views/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Views.DeleteViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Views.DeleteViewRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getView

- **Signature**: `getView(request: Views.GetViewRequest, options?: RequestOptions): ApiPromise<ViewDto, Views.GetViewError>`
- **Wire**: `GET /v2/views/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ViewDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Views.GetViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Views.GetViewRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewDto` | `viewDtoSchema` | `src/models/view-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getViewsByRecordType

- **Signature**: `getViewsByRecordType(request: Views.GetViewsByRecordTypeRequest, options?: RequestOptions): ApiPromise<CursorResponseViewDto, Views.GetViewsByRecordTypeError>`
- **Wire**: `GET /v2/record-types/{recordTypeId}/views`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CursorResponseViewDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Views.GetViewsByRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Views.GetViewsByRecordTypeRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CursorResponseViewDto` | `cursorResponseViewDtoSchema` | `src/models/cursor-response-view-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### patchView

- **Signature**: `patchView(request: Views.PatchViewRequest, options?: RequestOptions): ApiPromise<ViewDto, Views.PatchViewError>`
- **Wire**: `PATCH /v2/views/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ViewDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Views.PatchViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Views.PatchViewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ViewDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewDto` | `viewDtoSchema` | `src/models/view-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### updateView

- **Signature**: `updateView(request: Views.UpdateViewRequest, options?: RequestOptions): ApiPromise<ViewDto, Views.UpdateViewError>`
- **Wire**: `PUT /v2/views/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ViewDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Views.UpdateViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Views.UpdateViewRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ViewDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ViewDto` | `viewDtoSchema` | `src/models/view-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

