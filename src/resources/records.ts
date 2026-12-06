import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { FileInput } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  bulkDeleteRequestDtoInternalSchema,
  type BulkDeleteRequestDto,
} from "../models/bulk-delete-request-dto.js";
import {
  cursorResponseHistoryEntryDtoSchema,
  type CursorResponseHistoryEntryDto,
} from "../models/cursor-response-history-entry-dto.js";
import { groupedRecordsDtoSchema, type GroupedRecordsDto } from "../models/grouped-records-dto.js";
import {
  moveRecordsRequestDtoInternalSchema,
  type MoveRecordsRequestDto,
} from "../models/move-records-request-dto.js";
import { pageRecordDtoInternalSchema, type PageRecordDto } from "../models/page-record-dto.js";
import { recordBaseDtoInternalSchema, type RecordBaseDto } from "../models/record-base-dto.js";
import {
  recordBulkResponseDtoInternalSchema,
  type RecordBulkResponseDto,
} from "../models/record-bulk-response-dto.js";
import { recordDtoSchema, type RecordDto } from "../models/record-dto.js";
import { recordDto2InternalSchema, type RecordDto2 } from "../models/record-dto2.js";
import { recordSearchDtoSchema, type RecordSearchDto } from "../models/record-search-dto.js";
import {
  recordSearchPageDtoInternalSchema,
  type RecordSearchPageDto,
} from "../models/record-search-page-dto.js";
import {
  recordSearchRequestDtoInternalSchema,
  recordSearchRequestDtoSchema,
  type RecordSearchRequestDto,
} from "../models/record-search-request-dto.js";
import { v2ProblemDetailSchema, type V2ProblemDetail } from "../models/v2-problem-detail.js";
import type { Servers } from "../servers.js";

/**
 * Record Controller
 */
export class Records {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Bulk Create Records
   *
   * @remarks
   * Create multiple records in a record type in a single request. Limited to 100 records per
   * request.
   *
   * @returns All items created successfully
   *
   * @throws {@link Records.BulkCreateRecordsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkCreateRecords(
    request: Records.BulkCreateRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordBulkResponseDto, Records.BulkCreateRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/bulk"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [{ name: "aliased", value: request.aliased, schema: s.defaulted(s.boolean(), false) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.array(s.lazy(() => recordBaseDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: recordBulkResponseDtoInternalSchema },
        errorFactory: Records.BulkCreateRecordsError,
      },
      options,
    );
  }

  /**
   * Bulk Delete Records
   *
   * @remarks
   * Delete multiple records by their IDs in a single request. Limited to 100 records per request.
   *
   * @returns All items deleted successfully
   *
   * @throws {@link Records.BulkDeleteRecordsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkDeleteRecords(
    request: Records.BulkDeleteRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordBulkResponseDto, Records.BulkDeleteRecordsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/bulk"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: bulkDeleteRequestDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordBulkResponseDtoInternalSchema },
        errorFactory: Records.BulkDeleteRecordsError,
      },
      options,
    );
  }

  /**
   * Bulk Patch Records
   *
   * @remarks
   * Partially update multiple records using PATCH semantics (merge-patch). Only provided fields are
   * updated; omitted fields remain unchanged. Each record must include an id. Limited to 100
   * records per request.
   *
   * @returns All items patched successfully
   *
   * @throws {@link Records.BulkPatchRecordsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkPatchRecords(
    request: Records.BulkPatchRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordBulkResponseDto, Records.BulkPatchRecordsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/bulk"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [{ name: "aliased", value: request.aliased, schema: s.defaulted(s.boolean(), false) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.array(s.lazy(() => recordBaseDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: recordBulkResponseDtoInternalSchema },
        errorFactory: Records.BulkPatchRecordsError,
      },
      options,
    );
  }

  /**
   * Bulk Update Records
   *
   * @remarks
   * Update multiple records using PUT semantics (full replacement). All fields not provided will be
   * set to null. Each record must include an id. Limited to 100 records per request.
   *
   * @returns All items updated successfully
   *
   * @throws {@link Records.BulkUpdateRecordsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkUpdateRecords(
    request: Records.BulkUpdateRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordBulkResponseDto, Records.BulkUpdateRecordsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/bulk"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [{ name: "aliased", value: request.aliased, schema: s.defaulted(s.boolean(), false) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.array(s.lazy(() => recordBaseDtoInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: recordBulkResponseDtoInternalSchema },
        errorFactory: Records.BulkUpdateRecordsError,
      },
      options,
    );
  }

  /**
   * Create Record
   *
   * @remarks
   * Create a new record with the given details.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRecord(
    request: Records.CreateRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/records"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordDtoSchema },
      },
      {
        success: { kind: "json", schema: recordDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Record by ID
   *
   * @remarks
   * Delete a specific record by its ID.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecord(
    request: Records.DeleteRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete thumbnail on record
   *
   * @remarks
   * Remove the record's thumbnail. Idempotent — succeeds with 204 even when no thumbnail is set.
   *
   * @returns Thumbnail removed
   *
   * @throws {@link Records.DeleteThumbnailError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteThumbnail(
    request: Records.DeleteThumbnailRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Records.DeleteThumbnailError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/records/{id}/thumbnail"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Records.DeleteThumbnailError,
      },
      options,
    );
  }

  /**
   * Delete Record
   *
   * @remarks
   * Delete a record by its ID.
   *
   * @returns No Content
   *
   * @throws {@link Records.DeleteV2RecordsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteV2RecordsById(
    request: Records.DeleteV2RecordsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Records.DeleteV2RecordsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Records.DeleteV2RecordsByIdError,
      },
      options,
    );
  }

  /**
   * Get Record Field Change History
   *
   * @remarks
   * Retrieve a cursor-paginated list of field change events for a specific record.
   *
   * @returns OK
   *
   * @throws {@link Records.GetHistoryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHistory(
    request: Records.GetHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<CursorResponseHistoryEntryDto, Records.GetHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/records/{id}/history"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cursorResponseHistoryEntryDtoSchema },
        errorFactory: Records.GetHistoryError,
      },
      options,
    );
  }

  /**
   * Get Record
   *
   * @remarks
   * Retrieve a specific record by its ID along with optional attributes.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecord(request: Records.GetRecordRequest, options?: RequestOptions): ApiPromise<RecordDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "aliased", value: request.aliased, schema: s.optional(s.boolean()) },
          { name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recordDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Records by Record Type
   *
   * @remarks
   * Retrieve a page-based paginated list of records for a specific record type. Uses standard
   * page/size query parameters (default page=0, size=20, sorted by createdAt).
   *
   * @returns OK
   *
   * @throws {@link Records.GetRecordsByRecordTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecordsByRecordType(
    request: Records.GetRecordsByRecordTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<PageRecordDto, Records.GetRecordsByRecordTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "size", value: request.size, schema: s.defaulted(s.int(), 20) },
          { name: "sort", value: request.sort, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: pageRecordDtoInternalSchema },
        errorFactory: Records.GetRecordsByRecordTypeError,
      },
      options,
    );
  }

  /**
   * Search Records (GET)
   *
   * @remarks
   * Search records using query parameters. Accepts a JSON filter string using the composite filter
   * pattern, field projection, and alias-based field access. Returns page-based paginated records
   * along with group information.
   *
   * @returns OK
   *
   * @throws {@link Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2RecordTypesByRecordTypeIdRecordsSearch(
    request: Records.GetV2RecordTypesByRecordTypeIdRecordsSearchRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordSearchPageDto, Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/search"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [
          { name: "recordTypeAlias", value: request.recordTypeAlias, schema: s.optional(s.string()) },
          { name: "aliased", value: request.aliased, schema: s.defaulted(s.boolean(), false) },
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          {
            name: "groupingFieldIds",
            value: request.groupingFieldIds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "scopeWorkspaceIds",
            value: request.scopeWorkspaceIds,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "globalRecordTypeWorkspaceFieldId",
            value: request.globalRecordTypeWorkspaceFieldId,
            schema: s.optional(s.string()),
          },
          { name: "fieldIds", value: request.fieldIds, schema: s.optional(s.array(s.string())) },
          { name: "fieldAliases", value: request.fieldAliases, schema: s.optional(s.array(s.string())) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "size", value: request.size, schema: s.defaulted(s.int(), 100) },
          { name: "sort", value: request.sort, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recordSearchPageDtoInternalSchema },
        errorFactory: Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError,
      },
      options,
    );
  }

  /**
   * Get Record
   *
   * @remarks
   * Retrieve a record by its ID.
   *
   * @returns OK
   *
   * @throws {@link Records.GetV2RecordsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getV2RecordsById(
    request: Records.GetV2RecordsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto2, Records.GetV2RecordsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: recordDto2InternalSchema },
        errorFactory: Records.GetV2RecordsByIdError,
      },
      options,
    );
  }

  /**
   * Move Records
   *
   * @remarks
   * Reorder one or more records within a record type by specifying where to place them. Provide
   * exactly one of putAfterRecordId (place after) or putBeforeRecordId (place before). Maximum 100
   * records per request. Requires EDIT permission on the record type. Move is all-or-nothing: on
   * failure, no records are reordered.
   *
   * @returns All items moved successfully
   *
   * @throws {@link Records.MoveRecordsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveRecords(
    request: Records.MoveRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordBulkResponseDto, Records.MoveRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/move"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: moveRecordsRequestDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordBulkResponseDtoInternalSchema },
        errorFactory: Records.MoveRecordsError,
      },
      options,
    );
  }

  /**
   * Patch Record
   *
   * @remarks
   * Partially update an existing record using PATCH (merge-patch semantics). Only provided fields
   * will be updated; omitted fields remain unchanged. Setting a field value to JSON null (e.g.
   * {"data":{"F123":null}}) explicitly clears that field; omitting the key leaves the field
   * untouched. For list-type fields (connections, multi-select), you can use operational updates:
   * [{"op": "add", "value": [...]}, {"op": "remove", "value": [...]}].
   *
   * @returns OK
   *
   * @throws {@link Records.PatchRecordError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  patchRecord(
    request: Records.PatchRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto2, Records.PatchRecordError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordDto2InternalSchema },
        errorFactory: Records.PatchRecordError,
      },
      options,
    );
  }

  /**
   * Create Record
   *
   * @remarks
   * Create a new record in a record type. Subject to limits: max 25,000 records per record type.
   *
   * @returns Created
   *
   * @throws {@link Records.PostV2RecordTypesByRecordTypeIdRecordsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postV2RecordTypesByRecordTypeIdRecords(
    request: Records.PostV2RecordTypesByRecordTypeIdRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto2, Records.PostV2RecordTypesByRecordTypeIdRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordDto2InternalSchema },
        errorFactory: Records.PostV2RecordTypesByRecordTypeIdRecordsError,
      },
      options,
    );
  }

  /**
   * Search Records (POST)
   *
   * @remarks
   * Search records using the composite filter pattern with strongly-typed conditions. Supports
   * recursive AND/OR filter nesting, sorting, grouping, field projection, and alias-based field
   * access. Returns page-based paginated records along with group information.
   *
   * @returns OK
   *
   * @throws {@link Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postV2RecordTypesByRecordTypeIdRecordsSearch(
    request: Records.PostV2RecordTypesByRecordTypeIdRecordsSearchRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordSearchPageDto, Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/record-types/{recordTypeId}/records/search"),
        auth: noneAuth,
        pathParams: [{ name: "recordTypeId", value: request.recordTypeId, schema: s.string() }],
        query: [
          { name: "aliased", value: request.aliased, schema: s.defaulted(s.boolean(), false) },
          { name: "fieldIds", value: request.fieldIds, schema: s.optional(s.array(s.string())) },
          { name: "fieldAliases", value: request.fieldAliases, schema: s.optional(s.array(s.string())) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "size", value: request.size, schema: s.defaulted(s.int(), 100) },
          { name: "sort", value: request.sort, schema: s.optional(s.array(s.string())) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordSearchRequestDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordSearchPageDtoInternalSchema },
        errorFactory: Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError,
      },
      options,
    );
  }

  /**
   * Update Record
   *
   * @remarks
   * Update an existing record using PUT (full replacement). All fields not provided in the request
   * will be set to null.
   *
   * @returns OK
   *
   * @throws {@link Records.PutV2RecordsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putV2RecordsById(
    request: Records.PutV2RecordsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto2, Records.PutV2RecordsByIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordBaseDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: recordDto2InternalSchema },
        errorFactory: Records.PutV2RecordsByIdError,
      },
      options,
    );
  }

  /**
   * Search Records by field values
   *
   * @remarks
   * Search for records based on specific field values.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRecordsGet(
    request: Records.SearchRecordsGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GroupedRecordsDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/records/search"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "recordTypeId", value: request.recordTypeId, schema: s.optional(s.string()) },
          { name: "recordTypeAlias", value: request.recordTypeAlias, schema: s.optional(s.string()) },
          { name: "aliased", value: request.aliased, schema: s.optional(s.boolean()) },
          { name: "filters", value: request.filters, schema: s.optional(s.string()) },
          {
            name: "groupingFieldIds",
            value: request.groupingFieldIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 500) },
          { name: "rowOrderViewId", value: request.rowOrderViewId, schema: s.optional(s.string()) },
          { name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupedRecordsDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Search Records by field values
   *
   * @remarks
   * Search for records based on specific field values.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRecordsPost(
    request: Records.SearchRecordsPostRequest,
    options?: RequestOptions,
  ): ApiPromise<GroupedRecordsDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/records/search"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "recordTypeAlias", value: request.recordTypeAlias, schema: s.optional(s.string()) },
          { name: "aliased", value: request.aliased, schema: s.optional(s.boolean()) },
          { name: "attributes", value: request.attributes, schema: s.optional(s.array(s.string())) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordSearchDtoSchema },
      },
      {
        success: { kind: "json", schema: groupedRecordsDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Record
   *
   * @remarks
   * Update an existing record with the given ID and details.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRecord(
    request: Records.UpdateRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/records/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: recordDtoSchema },
      },
      {
        success: { kind: "json", schema: recordDtoSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Upload thumbnail on record
   *
   * @remarks
   * Replace the record's thumbnail with the uploaded image. Each successful upload produces a new
   * URL, even for identical content.
   *
   * @returns Thumbnail uploaded
   *
   * @throws {@link Records.UploadThumbnailError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link WorkfrontError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  uploadThumbnail(
    request: Records.UploadThumbnailRequest,
    options?: RequestOptions,
  ): ApiPromise<RecordDto2, Records.UploadThumbnailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/records/{id}/thumbnail"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "multipart", value: [{ kind: "file", name: "file", value: request.file }] },
      },
      {
        success: { kind: "json", schema: recordDto2InternalSchema },
        errorFactory: Records.UploadThumbnailError,
      },
      options,
    );
  }
}

export namespace Records {
  export type BulkCreateRecordsRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /**
     * Flag to include alias support in response (field keys will be aliases instead of IDs)
     *
     * @default false
     */
    aliased?: boolean;
    body: RecordBaseDto[];
  };

  export class BulkCreateRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkCreateRecordsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type BulkDeleteRecordsRequest = {
    /** ID of the record type */
    recordTypeId: string;
    body: BulkDeleteRequestDto;
  };

  export class BulkDeleteRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkDeleteRecordsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type BulkPatchRecordsRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /**
     * Flag to include alias support in response (field keys will be aliases instead of IDs)
     *
     * @default false
     */
    aliased?: boolean;
    body: RecordBaseDto[];
  };

  export class BulkPatchRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkPatchRecordsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type BulkUpdateRecordsRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /**
     * Flag to include alias support in response (field keys will be aliases instead of IDs)
     *
     * @default false
     */
    aliased?: boolean;
    body: RecordBaseDto[];
  };

  export class BulkUpdateRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkUpdateRecordsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type CreateRecordRequest = {
    body: RecordDto;
  };

  export type DeleteRecordRequest = {
    /** ID of the record to be deleted */
    id: string;
  };

  export type DeleteThumbnailRequest = {
    /** ID of the record */
    id: string;
  };

  export class DeleteThumbnailError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThumbnailError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type DeleteV2RecordsByIdRequest = {
    /** ID of the record to be deleted */
    id: string;
  };

  export class DeleteV2RecordsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV2RecordsByIdError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetHistoryRequest = {
    /** ID of the record */
    id: string;
    /** Cursor from the previous page response for fetching the next page */
    cursor?: string;
    /** Maximum number of items to return per page (1-50, default 20) @default 20 */
    limit?: number;
  };

  export const getHistoryRequestSchema: Schema<GetHistoryRequest> = s.lazySchema(() =>
    s.object<GetHistoryRequest>({
      id: s.string(),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
    }),
  );

  export class GetHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHistoryError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetRecordRequest = {
    /** ID of the record to be retrieved */
    id: string;
    /** Flag to include alias support */
    aliased?: boolean;
    /** List of attributes to be included in the response */
    attributes?: string[];
  };

  export type GetRecordsByRecordTypeRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /** Zero-based page index (0..N) @default 0 */
    page?: number;
    /** The size of the page to be returned @default 20 */
    size?: number;
    /**
     * Sorting criteria in the format: property,(asc|desc). Default sort order is ascending.
     * Multiple sort criteria are supported.
     */
    sort?: string[];
  };

  export const getRecordsByRecordTypeRequestSchema: Schema<GetRecordsByRecordTypeRequest> = s.lazySchema(() =>
    s.object<GetRecordsByRecordTypeRequest>({
      recordTypeId: s.string(),
      page: s.defaulted(s.int().check(s.gte(0)), 0),
      size: s.defaulted(s.int().check(s.gte(1)), 20),
      sort: s.optional(s.array(s.string())),
    }),
  );

  export class GetRecordsByRecordTypeError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecordsByRecordTypeError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetV2RecordTypesByRecordTypeIdRecordsSearchRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /** Alias of the record type */
    recordTypeAlias?: string;
    /**
     * Flag to include alias support in response (field keys will be aliases instead of IDs)
     *
     * @default false
     */
    aliased?: boolean;
    /**
     * JSON filter using the composite filter pattern. Example:
     * {"operator":"AND","conditions":[{"fieldId":"status","condition":"IS","value":"Active"}]}
     */
    filter?: string;
    /** List of field IDs to group results by */
    groupingFieldIds?: string[];
    /** List of workspace IDs to scope the search to (for global record types) */
    scopeWorkspaceIds?: string[];
    /** ID of the global record type workspace field (for global record types) */
    globalRecordTypeWorkspaceFieldId?: string;
    /** List of field IDs to include in the record's data */
    fieldIds?: string[];
    /** List of field aliases to include in the record's data */
    fieldAliases?: string[];
    /** Zero-based page index (0..N) @default 0 */
    page?: number;
    /** The size of the page to be returned @default 100 */
    size?: number;
    /**
     * Sorting criteria in the format: property,(asc|desc). Default sort order is ascending.
     * Multiple sort criteria are supported.
     */
    sort?: string[];
  };

  export const getV2RecordTypesByRecordTypeIdRecordsSearchRequestSchema: Schema<GetV2RecordTypesByRecordTypeIdRecordsSearchRequest> =
    s.lazySchema(() =>
      s.object<GetV2RecordTypesByRecordTypeIdRecordsSearchRequest>({
        recordTypeId: s.string(),
        recordTypeAlias: s.optional(s.string()),
        aliased: s.defaulted(s.boolean(), false),
        filter: s.optional(s.string()),
        groupingFieldIds: s.optional(s.array(s.string())),
        scopeWorkspaceIds: s.optional(s.array(s.string())),
        globalRecordTypeWorkspaceFieldId: s.optional(s.string()),
        fieldIds: s.optional(s.array(s.string())),
        fieldAliases: s.optional(s.array(s.string())),
        page: s.defaulted(s.int().check(s.gte(0)), 0),
        size: s.defaulted(s.int().check(s.gte(1)), 100),
        sort: s.optional(s.array(s.string())),
      }),
    );

  export class GetV2RecordTypesByRecordTypeIdRecordsSearchError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2RecordTypesByRecordTypeIdRecordsSearchError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type GetV2RecordsByIdRequest = {
    /** ID of the record to be retrieved */
    id: string;
  };

  export class GetV2RecordsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV2RecordsByIdError> = [
      { on: 401, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type MoveRecordsRequest = {
    /** ID of the record type */
    recordTypeId: string;
    body: MoveRecordsRequestDto;
  };

  export class MoveRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<MoveRecordsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PatchRecordRequest = {
    /** ID of the record to be patched */
    id: string;
    body: RecordBaseDto;
  };

  export class PatchRecordError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Declared<"v2ProblemDetail7", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PatchRecordError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 422, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail7", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PostV2RecordTypesByRecordTypeIdRecordsRequest = {
    /** ID of the record type */
    recordTypeId: string;
    body: RecordBaseDto;
  };

  export class PostV2RecordTypesByRecordTypeIdRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV2RecordTypesByRecordTypeIdRecordsError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 422, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PostV2RecordTypesByRecordTypeIdRecordsSearchRequest = {
    /** ID of the record type */
    recordTypeId: string;
    /**
     * Flag to include alias support in response (field keys will be aliases instead of IDs)
     *
     * @default false
     */
    aliased?: boolean;
    /** List of field IDs to include in the record's data */
    fieldIds?: string[];
    /** List of field aliases to include in the record's data */
    fieldAliases?: string[];
    /** Zero-based page index (0..N) @default 0 */
    page?: number;
    /** The size of the page to be returned @default 100 */
    size?: number;
    /**
     * Sorting criteria in the format: property,(asc|desc). Default sort order is ascending.
     * Multiple sort criteria are supported.
     */
    sort?: string[];
    body: RecordSearchRequestDto;
  };

  export const postV2RecordTypesByRecordTypeIdRecordsSearchRequestSchema: Schema<PostV2RecordTypesByRecordTypeIdRecordsSearchRequest> =
    s.lazySchema(() =>
      s.object<PostV2RecordTypesByRecordTypeIdRecordsSearchRequest>({
        recordTypeId: s.string(),
        aliased: s.defaulted(s.boolean(), false),
        fieldIds: s.optional(s.array(s.string())),
        fieldAliases: s.optional(s.array(s.string())),
        page: s.defaulted(s.int().check(s.gte(0)), 0),
        size: s.defaulted(s.int().check(s.gte(1)), 100),
        sort: s.optional(s.array(s.string())),
        body: recordSearchRequestDtoSchema,
      }),
    );

  export class PostV2RecordTypesByRecordTypeIdRecordsSearchError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV2RecordTypesByRecordTypeIdRecordsSearchError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type PutV2RecordsByIdRequest = {
    /** ID of the record to be updated */
    id: string;
    body: RecordBaseDto;
  };

  export class PutV2RecordsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Declared<"v2ProblemDetail7", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutV2RecordsByIdError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 409, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 422, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail7", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }

  export type SearchRecordsGetRequest = {
    /** Id of the record type */
    recordTypeId?: string;
    /** Alias of the record type */
    recordTypeAlias?: string;
    /** Flag to include alias support */
    aliased?: boolean;
    /** Filters */
    filters?: string;
    /** Grouping field ids */
    groupingFieldIds?: string[];
    /** Offset @default 0 */
    offset?: number;
    /** Limit @default 500 */
    limit?: number;
    /** Row order view id */
    rowOrderViewId?: string;
    /** List of attributes to be included in the response */
    attributes?: string[];
  };

  export type SearchRecordsPostRequest = {
    /** Alias of the record type */
    recordTypeAlias?: string;
    /** Flag to include alias support */
    aliased?: boolean;
    /** List of attributes to be included in the response */
    attributes?: string[];
    body: RecordSearchDto;
  };

  export type UpdateRecordRequest = {
    /** ID of the record to be updated */
    id: string;
    body: RecordDto;
  };

  export type UploadThumbnailRequest = {
    /** ID of the record */
    id: string;
    /** PNG or JPEG image file */
    file: FileInput;
  };

  export class UploadThumbnailError extends ApiError {
    declare readonly payload:
      | Declared<"v2ProblemDetail", V2ProblemDetail>
      | Declared<"v2ProblemDetail2", V2ProblemDetail>
      | Declared<"v2ProblemDetail3", V2ProblemDetail>
      | Declared<"v2ProblemDetail4", V2ProblemDetail>
      | Declared<"v2ProblemDetail5", V2ProblemDetail>
      | Declared<"v2ProblemDetail6", V2ProblemDetail>
      | Undeclared;

    static readonly errors: ErrorDecoders<UploadThumbnailError> = [
      { on: 400, kind: "v2ProblemDetail", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 401, kind: "v2ProblemDetail2", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 403, kind: "v2ProblemDetail3", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 404, kind: "v2ProblemDetail4", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 413, kind: "v2ProblemDetail5", decode: { kind: "json", schema: v2ProblemDetailSchema } },
      { on: 500, kind: "v2ProblemDetail6", decode: { kind: "json", schema: v2ProblemDetailSchema } },
    ];
  }
}
