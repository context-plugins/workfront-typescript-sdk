<!-- Generated file — do not edit; regenerated with the SDK. -->

# Records — operations

Accessor: `client.records` · Source: `src/resources/records.ts` · 22 operations · Request and error types: namespace `Records`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `workfront`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### bulkCreateRecords

- **Signature**: `bulkCreateRecords(request: Records.BulkCreateRecordsRequest, options?: RequestOptions): ApiPromise<RecordBulkResponseDto, Records.BulkCreateRecordsError>`
- **Wire**: `POST /v2/record-types/{recordTypeId}/records/bulk`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordBulkResponseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.BulkCreateRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.BulkCreateRecordsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `aliased` | `query` | `boolean` | no | `false` |
| `body` | `body` | `RecordBaseDto[]` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordBaseDto` | `recordBaseDtoSchema` | `src/models/record-base-dto.ts` |
| `RecordBulkResponseDto` | `recordBulkResponseDtoSchema` | `src/models/record-bulk-response-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### bulkDeleteRecords

- **Signature**: `bulkDeleteRecords(request: Records.BulkDeleteRecordsRequest, options?: RequestOptions): ApiPromise<RecordBulkResponseDto, Records.BulkDeleteRecordsError>`
- **Wire**: `DELETE /v2/record-types/{recordTypeId}/records/bulk`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordBulkResponseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.BulkDeleteRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.BulkDeleteRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes |
| `body` | `body` | `BulkDeleteRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BulkDeleteRequestDto` | `bulkDeleteRequestDtoSchema` | `src/models/bulk-delete-request-dto.ts` |
| `RecordBulkResponseDto` | `recordBulkResponseDtoSchema` | `src/models/record-bulk-response-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### bulkPatchRecords

- **Signature**: `bulkPatchRecords(request: Records.BulkPatchRecordsRequest, options?: RequestOptions): ApiPromise<RecordBulkResponseDto, Records.BulkPatchRecordsError>`
- **Wire**: `PATCH /v2/record-types/{recordTypeId}/records/bulk`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordBulkResponseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.BulkPatchRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.BulkPatchRecordsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `aliased` | `query` | `boolean` | no | `false` |
| `body` | `body` | `RecordBaseDto[]` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordBaseDto` | `recordBaseDtoSchema` | `src/models/record-base-dto.ts` |
| `RecordBulkResponseDto` | `recordBulkResponseDtoSchema` | `src/models/record-bulk-response-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### bulkUpdateRecords

- **Signature**: `bulkUpdateRecords(request: Records.BulkUpdateRecordsRequest, options?: RequestOptions): ApiPromise<RecordBulkResponseDto, Records.BulkUpdateRecordsError>`
- **Wire**: `PUT /v2/record-types/{recordTypeId}/records/bulk`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordBulkResponseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.BulkUpdateRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.BulkUpdateRecordsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `aliased` | `query` | `boolean` | no | `false` |
| `body` | `body` | `RecordBaseDto[]` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordBaseDto` | `recordBaseDtoSchema` | `src/models/record-base-dto.ts` |
| `RecordBulkResponseDto` | `recordBulkResponseDtoSchema` | `src/models/record-bulk-response-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### createRecord

- **Signature**: `createRecord(request: Records.CreateRecordRequest, options?: RequestOptions): ApiPromise<RecordDto, ApiError>`
- **Wire**: `POST /v1/records`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Records.CreateRecordRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RecordDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordDto` | `recordDtoSchema` | `src/models/record-dto.ts` |

### deleteRecord

- **Signature**: `deleteRecord(request: Records.DeleteRecordRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `DELETE /v1/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Records.DeleteRecordRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### deleteThumbnail

- **Signature**: `deleteThumbnail(request: Records.DeleteThumbnailRequest, options?: RequestOptions): ApiPromise<undefined, Records.DeleteThumbnailError>`
- **Wire**: `DELETE /v2/records/{id}/thumbnail`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.DeleteThumbnailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.DeleteThumbnailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### deleteV2RecordsById

- **Signature**: `deleteV2RecordsById(request: Records.DeleteV2RecordsByIdRequest, options?: RequestOptions): ApiPromise<undefined, Records.DeleteV2RecordsByIdError>`
- **Wire**: `DELETE /v2/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.DeleteV2RecordsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.DeleteV2RecordsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getHistory

- **Signature**: `getHistory(request: Records.GetHistoryRequest, options?: RequestOptions): ApiPromise<CursorResponseHistoryEntryDto, Records.GetHistoryError>`
- **Wire**: `GET /v2/records/{id}/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CursorResponseHistoryEntryDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.GetHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.GetHistoryRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `20` |

| Type | Schema value | Source |
| --- | --- | --- |
| `CursorResponseHistoryEntryDto` | `cursorResponseHistoryEntryDtoSchema` | `src/models/cursor-response-history-entry-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getRecord

- **Signature**: `getRecord(request: Records.GetRecordRequest, options?: RequestOptions): ApiPromise<RecordDto, ApiError>`
- **Wire**: `GET /v1/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Records.GetRecordRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `aliased` | `query` | `boolean` | no |
| `attributes` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordDto` | `recordDtoSchema` | `src/models/record-dto.ts` |

### getRecordsByRecordType

- **Signature**: `getRecordsByRecordType(request: Records.GetRecordsByRecordTypeRequest, options?: RequestOptions): ApiPromise<PageRecordDto, Records.GetRecordsByRecordTypeError>`
- **Wire**: `GET /v2/record-types/{recordTypeId}/records`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PageRecordDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.GetRecordsByRecordTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.GetRecordsByRecordTypeRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `page` | `query` | `number` | no | `0` |
| `size` | `query` | `number` | no | `20` |
| `sort` | `query` | `string[]` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PageRecordDto` | `pageRecordDtoSchema` | `src/models/page-record-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getV2RecordTypesByRecordTypeIdRecordsSearch

- **Signature**: `getV2RecordTypesByRecordTypeIdRecordsSearch(request: Records.GetV2RecordTypesByRecordTypeIdRecordsSearchRequest, options?: RequestOptions): ApiPromise<RecordSearchPageDto, Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError>`
- **Wire**: `GET /v2/record-types/{recordTypeId}/records/search`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordSearchPageDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.GetV2RecordTypesByRecordTypeIdRecordsSearchRequest` (12):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `recordTypeAlias` | `query` | `string` | no | — |
| `aliased` | `query` | `boolean` | no | `false` |
| `filter` | `query` | `string` | no | — |
| `groupingFieldIds` | `query` | `string[]` | no | — |
| `scopeWorkspaceIds` | `query` | `string[]` | no | — |
| `globalRecordTypeWorkspaceFieldId` | `query` | `string` | no | — |
| `fieldIds` | `query` | `string[]` | no | — |
| `fieldAliases` | `query` | `string[]` | no | — |
| `page` | `query` | `number` | no | `0` |
| `size` | `query` | `number` | no | `100` |
| `sort` | `query` | `string[]` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordSearchPageDto` | `recordSearchPageDtoSchema` | `src/models/record-search-page-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### getV2RecordsById

- **Signature**: `getV2RecordsById(request: Records.GetV2RecordsByIdRequest, options?: RequestOptions): ApiPromise<RecordDto2, Records.GetV2RecordsByIdError>`
- **Wire**: `GET /v2/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RecordDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.GetV2RecordsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [401] `V2ProblemDetail` · `"v2ProblemDetail2"` [403] `V2ProblemDetail` · `"v2ProblemDetail3"` [404] `V2ProblemDetail` · `"v2ProblemDetail4"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.GetV2RecordsByIdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordDto2` | `recordDto2Schema` | `src/models/record-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### moveRecords

- **Signature**: `moveRecords(request: Records.MoveRecordsRequest, options?: RequestOptions): ApiPromise<RecordBulkResponseDto, Records.MoveRecordsError>`
- **Wire**: `POST /v2/record-types/{recordTypeId}/records/move`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordBulkResponseDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.MoveRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.MoveRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes |
| `body` | `body` | `MoveRecordsRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MoveRecordsRequestDto` | `moveRecordsRequestDtoSchema` | `src/models/move-records-request-dto.ts` |
| `RecordBulkResponseDto` | `recordBulkResponseDtoSchema` | `src/models/record-bulk-response-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### patchRecord

- **Signature**: `patchRecord(request: Records.PatchRecordRequest, options?: RequestOptions): ApiPromise<RecordDto2, Records.PatchRecordError>`
- **Wire**: `PATCH /v2/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.PatchRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [422] `V2ProblemDetail` · `"v2ProblemDetail7"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.PatchRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RecordBaseDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordBaseDto` | `recordBaseDtoSchema` | `src/models/record-base-dto.ts` |
| `RecordDto2` | `recordDto2Schema` | `src/models/record-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### postV2RecordTypesByRecordTypeIdRecords

- **Signature**: `postV2RecordTypesByRecordTypeIdRecords(request: Records.PostV2RecordTypesByRecordTypeIdRecordsRequest, options?: RequestOptions): ApiPromise<RecordDto2, Records.PostV2RecordTypesByRecordTypeIdRecordsError>`
- **Wire**: `POST /v2/record-types/{recordTypeId}/records`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.PostV2RecordTypesByRecordTypeIdRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [422] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.PostV2RecordTypesByRecordTypeIdRecordsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes |
| `body` | `body` | `RecordBaseDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordBaseDto` | `recordBaseDtoSchema` | `src/models/record-base-dto.ts` |
| `RecordDto2` | `recordDto2Schema` | `src/models/record-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### postV2RecordTypesByRecordTypeIdRecordsSearch

- **Signature**: `postV2RecordTypesByRecordTypeIdRecordsSearch(request: Records.PostV2RecordTypesByRecordTypeIdRecordsSearchRequest, options?: RequestOptions): ApiPromise<RecordSearchPageDto, Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError>`
- **Wire**: `POST /v2/record-types/{recordTypeId}/records/search`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordSearchPageDto`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.PostV2RecordTypesByRecordTypeIdRecordsSearchRequest` (8):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `path` | `string` | yes | — |
| `aliased` | `query` | `boolean` | no | `false` |
| `fieldIds` | `query` | `string[]` | no | — |
| `fieldAliases` | `query` | `string[]` | no | — |
| `page` | `query` | `number` | no | `0` |
| `size` | `query` | `number` | no | `100` |
| `sort` | `query` | `string[]` | no | — |
| `body` | `body` | `RecordSearchRequestDto` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordSearchRequestDto` | `recordSearchRequestDtoSchema` | `src/models/record-search-request-dto.ts` |
| `RecordSearchPageDto` | `recordSearchPageDtoSchema` | `src/models/record-search-page-dto.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### putV2RecordsById

- **Signature**: `putV2RecordsById(request: Records.PutV2RecordsByIdRequest, options?: RequestOptions): ApiPromise<RecordDto2, Records.PutV2RecordsByIdError>`
- **Wire**: `PUT /v2/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.PutV2RecordsByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [409] `V2ProblemDetail` · `"v2ProblemDetail6"` [422] `V2ProblemDetail` · `"v2ProblemDetail7"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.PutV2RecordsByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RecordBaseDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordBaseDto` | `recordBaseDtoSchema` | `src/models/record-base-dto.ts` |
| `RecordDto2` | `recordDto2Schema` | `src/models/record-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

### searchRecordsGet

- **Signature**: `searchRecordsGet(request?: Records.SearchRecordsGetRequest, options?: RequestOptions): ApiPromise<GroupedRecordsDto, ApiError>`
- **Wire**: `GET /v1/records/search`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GroupedRecordsDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Records.SearchRecordsGetRequest` (9):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `recordTypeId` | `query` | `string` | no | — |
| `recordTypeAlias` | `query` | `string` | no | — |
| `aliased` | `query` | `boolean` | no | — |
| `filters` | `query` | `string` | no | — |
| `groupingFieldIds` | `query` | `string[]` | no | — |
| `offset` | `query` | `number` | no | `0` |
| `limit` | `query` | `number` | no | `500` |
| `rowOrderViewId` | `query` | `string` | no | — |
| `attributes` | `query` | `string[]` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupedRecordsDto` | `groupedRecordsDtoSchema` | `src/models/grouped-records-dto.ts` |

### searchRecordsPost

- **Signature**: `searchRecordsPost(request: Records.SearchRecordsPostRequest, options?: RequestOptions): ApiPromise<GroupedRecordsDto, ApiError>`
- **Wire**: `POST /v1/records/search`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GroupedRecordsDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Records.SearchRecordsPostRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordTypeAlias` | `query` | `string` | no |
| `aliased` | `query` | `boolean` | no |
| `attributes` | `query` | `string[]` | no |
| `body` | `body` | `RecordSearchDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordSearchDto` | `recordSearchDtoSchema` | `src/models/record-search-dto.ts` |
| `GroupedRecordsDto` | `groupedRecordsDtoSchema` | `src/models/grouped-records-dto.ts` |

### updateRecord

- **Signature**: `updateRecord(request: Records.UpdateRecordRequest, options?: RequestOptions): ApiPromise<RecordDto, ApiError>`
- **Wire**: `PUT /v1/records/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordDto`
- **Error**: `WorkfrontError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Records.UpdateRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `RecordDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordDto` | `recordDtoSchema` | `src/models/record-dto.ts` |

### uploadThumbnail

- **Signature**: `uploadThumbnail(request: Records.UploadThumbnailRequest, options?: RequestOptions): ApiPromise<RecordDto2, Records.UploadThumbnailError>`
- **Wire**: `POST /v2/records/{id}/thumbnail`
- **Auth**: none — public; no credential is sent
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RecordDto2`
- **Error**: `WorkfrontError` with `kind: "api"`, an instance of `Records.UploadThumbnailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v2ProblemDetail"` [400] `V2ProblemDetail` · `"v2ProblemDetail2"` [401] `V2ProblemDetail` · `"v2ProblemDetail3"` [403] `V2ProblemDetail` · `"v2ProblemDetail4"` [404] `V2ProblemDetail` · `"v2ProblemDetail5"` [413] `V2ProblemDetail` · `"v2ProblemDetail6"` [500] `V2ProblemDetail` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Records.UploadThumbnailRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `file` | `form` | `FileInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordDto2` | `recordDto2Schema` | `src/models/record-dto2.ts` |
| `V2ProblemDetail` | `v2ProblemDetailSchema` | `src/models/v2-problem-detail.ts` |

