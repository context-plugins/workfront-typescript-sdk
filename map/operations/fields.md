<!-- Generated file — do not edit; regenerated with the SDK. -->

# Fields — operations

Accessor: `client.fields` · Source: `src/resources/fields.ts` · 6 operations · Request and error types: namespace `Fields`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `workfront`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createField

- **Signature**: `createField(request: Fields.CreateFieldRequest, options?: RequestOptions): ApiPromise<FieldDto, Fields.CreateFieldError>`
- **Wire**: `POST /v2/record-types/{recordTypeId}/fields`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Fields.CreateFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.CreateFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes |
| `body` | `body` | `FieldDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldDto` | `fieldDtoSchema` | `src/models/field-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### deleteField

- **Signature**: `deleteField(request: Fields.DeleteFieldRequest, options?: RequestOptions): ApiPromise<undefined, Fields.DeleteFieldError>`
- **Wire**: `DELETE /v2/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Fields.DeleteFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.DeleteFieldRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getField

- **Signature**: `getField(request: Fields.GetFieldRequest, options?: RequestOptions): ApiPromise<FieldDto, Fields.GetFieldError>`
- **Wire**: `GET /v2/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FieldDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Fields.GetFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.GetFieldRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldDto` | `fieldDtoSchema` | `src/models/field-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getFieldsByRecordType

- **Signature**: `getFieldsByRecordType(request: Fields.GetFieldsByRecordTypeRequest, options?: RequestOptions): ApiPromise<CursorResponseFieldDto, Fields.GetFieldsByRecordTypeError>`
- **Wire**: `GET /v2/record-types/{recordTypeId}/fields`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CursorResponseFieldDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Fields.GetFieldsByRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.GetFieldsByRecordTypeRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CursorResponseFieldDto` | `cursorResponseFieldDtoSchema` | `src/models/cursor-response-field-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### patchField

- **Signature**: `patchField(request: Fields.PatchFieldRequest, options?: RequestOptions): ApiPromise<FieldDto, Fields.PatchFieldError>`
- **Wire**: `PATCH /v2/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Fields.PatchFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.PatchFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FieldDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldDto` | `fieldDtoSchema` | `src/models/field-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### updateField

- **Signature**: `updateField(request: Fields.UpdateFieldRequest, options?: RequestOptions): ApiPromise<FieldDto, Fields.UpdateFieldError>`
- **Wire**: `PUT /v2/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FieldDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Fields.UpdateFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fields.UpdateFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `FieldDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldDto` | `fieldDtoSchema` | `src/models/field-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

