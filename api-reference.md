# Reference

> Source: [WorkfrontClient](src/client.ts)

## Fields

> Source: [Fields](src/resources/fields.ts)

<details>
<summary><code>createField(request: Fields.CreateFieldRequest, options?: RequestOptions): ApiPromise&lt;FieldDto, Fields.CreateFieldError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new field in a record type. Subject to limits: max 500 fields per record type, max 20 long-text fields, max 20 formula fields, max 30 reference fields per record type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.createField({ recordTypeId: "some example string", body: {} });
  // TODO: Handle 'response' of type FieldDto
} catch (err) {
  // TODO: Handle 'err' of type Fields.CreateFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields
  .createField({ recordTypeId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>body</code> | <code>[FieldDto](src/models/field-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.createField(request)`

- **OnSuccess**: <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: throws <code>[Fields.CreateFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.createField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldDto, Fields.CreateFieldError&gt;</code>, with `result.value` of type <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteField(request: Fields.DeleteFieldRequest, options?: RequestOptions): ApiPromise&lt;undefined, Fields.DeleteFieldError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a field by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.fields.deleteField({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Fields.DeleteFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.deleteField({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the field to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.deleteField(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Fields.DeleteFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.deleteField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Fields.DeleteFieldError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getField(request: Fields.GetFieldRequest, options?: RequestOptions): ApiPromise&lt;FieldDto, Fields.GetFieldError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a field by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.getField({ id: "some example string" });
  // TODO: Handle 'response' of type FieldDto
} catch (err) {
  // TODO: Handle 'err' of type Fields.GetFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.getField({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the field to be retrieved |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.getField(request)`

- **OnSuccess**: <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: throws <code>[Fields.GetFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.getField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldDto, Fields.GetFieldError&gt;</code>, with `result.value` of type <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFieldsByRecordType(request: Fields.GetFieldsByRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;CursorResponseFieldDto, Fields.GetFieldsByRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a cursor-paginated list of fields for a specific record type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.getFieldsByRecordType({ recordTypeId: "some example string" });
  // TODO: Handle 'response' of type CursorResponseFieldDto
} catch (err) {
  // TODO: Handle 'err' of type Fields.GetFieldsByRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields
  .getFieldsByRecordType({ recordTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CursorResponseFieldDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>cursor?</code> | <code>string</code> | Cursor from the previous page response for fetching the next page |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (1-100, default 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.getFieldsByRecordType(request)`

- **OnSuccess**: <code>[CursorResponseFieldDto](src/models/cursor-response-field-dto.ts)</code>
- **OnError**: throws <code>[Fields.GetFieldsByRecordTypeError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.getFieldsByRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CursorResponseFieldDto, Fields.GetFieldsByRecordTypeError&gt;</code>, with `result.value` of type <code>[CursorResponseFieldDto](src/models/cursor-response-field-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchField(request: Fields.PatchFieldRequest, options?: RequestOptions): ApiPromise&lt;FieldDto, Fields.PatchFieldError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update a field using PATCH (merge-patch semantics). Only provided fields will be updated; omitted fields remain unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.patchField({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type FieldDto
} catch (err) {
  // TODO: Handle 'err' of type Fields.PatchFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.patchField({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the field to be patched |
| <code>body</code> | <code>[FieldDto](src/models/field-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.patchField(request)`

- **OnSuccess**: <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: throws <code>[Fields.PatchFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.patchField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldDto, Fields.PatchFieldError&gt;</code>, with `result.value` of type <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateField(request: Fields.UpdateFieldRequest, options?: RequestOptions): ApiPromise&lt;FieldDto, Fields.UpdateFieldError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing field using PUT (full replacement). All fields not provided in the request will be set to null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fields.updateField({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type FieldDto
} catch (err) {
  // TODO: Handle 'err' of type Fields.UpdateFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fields.updateField({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FieldDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the field to be updated |
| <code>body</code> | <code>[FieldDto](src/models/field-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fields.updateField(request)`

- **OnSuccess**: <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: throws <code>[Fields.UpdateFieldError](src/resources/fields.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fields.updateField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FieldDto, Fields.UpdateFieldError&gt;</code>, with `result.value` of type <code>[FieldDto](src/models/field-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Permissions

> Source: [Permissions](src/resources/permissions.ts)

<details>
<summary><code>createAccessRequest(request: Permissions.CreateAccessRequestRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Permissions.CreateAccessRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an access request for the current user on the given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.permissions.createAccessRequest({
    resourceType: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Permissions.CreateAccessRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .createAccessRequest({ resourceType: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (workspaces, record-types, records, views) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |
| <code>body?</code> | <code>[CreateAccessRequestDto](src/models/create-access-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.createAccessRequest(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Permissions.CreateAccessRequestError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.createAccessRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Permissions.CreateAccessRequestError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessRequests(request: Permissions.DeleteAccessRequestsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Permissions.DeleteAccessRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Dismisses the specified access requests by ID. Requires MANAGE permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.permissions.deleteAccessRequests({
    resourceType: "some example string",
    resourceId: "some example string",
    body: { requestIds: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Permissions.DeleteAccessRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .deleteAccessRequests({
    resourceType: "some example string",
    resourceId: "some example string",
    body: { requestIds: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (workspaces, record-types, records, views) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |
| <code>body</code> | <code>[DeleteAccessRequestsDto](src/models/delete-access-requests-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.deleteAccessRequests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Permissions.DeleteAccessRequestsError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.deleteAccessRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Permissions.DeleteAccessRequestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessRequests(request: Permissions.GetAccessRequestsRequest, options?: RequestOptions): ApiPromise&lt;AccessRequestDto[], Permissions.GetAccessRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all pending access requests for the given resource. Requires MANAGE permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.permissions.getAccessRequests({
    resourceType: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type AccessRequestDto[]
} catch (err) {
  // TODO: Handle 'err' of type Permissions.GetAccessRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .getAccessRequests({ resourceType: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessRequestDto[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (workspaces, record-types, records, views) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.getAccessRequests(request)`

- **OnSuccess**: <code>[AccessRequestDto](src/models/access-request-dto.ts)[]</code>
- **OnError**: throws <code>[Permissions.GetAccessRequestsError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.getAccessRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessRequestDto[], Permissions.GetAccessRequestsError&gt;</code>, with `result.value` of type <code>[AccessRequestDto](src/models/access-request-dto.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInheritance(request: Permissions.GetInheritanceRequest, options?: RequestOptions): ApiPromise&lt;InheritanceDto, Permissions.GetInheritanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns whether workspace members inherit their workspace-level access on the record type. Only valid for record-types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.permissions.getInheritance({
    resourceType: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type InheritanceDto
} catch (err) {
  // TODO: Handle 'err' of type Permissions.GetInheritanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .getInheritance({ resourceType: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InheritanceDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (must be record-types) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.getInheritance(request)`

- **OnSuccess**: <code>[InheritanceDto](src/models/inheritance-dto.ts)</code>
- **OnError**: throws <code>[Permissions.GetInheritanceError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.getInheritance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InheritanceDto, Permissions.GetInheritanceError&gt;</code>, with `result.value` of type <code>[InheritanceDto](src/models/inheritance-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMembers(request: Permissions.GetMembersRequest, options?: RequestOptions): ApiPromise&lt;MemberPermissionDto[], Permissions.GetMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all subjects (users, groups, teams) that have an explicit sharing relation on the resource. Requires MANAGE permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.permissions.getMembers({
    resourceType: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type MemberPermissionDto[]
} catch (err) {
  // TODO: Handle 'err' of type Permissions.GetMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .getMembers({ resourceType: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MemberPermissionDto[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (workspaces, record-types, records, views) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.getMembers(request)`

- **OnSuccess**: <code>[MemberPermissionDto](src/models/member-permission-dto.ts)[]</code>
- **OnError**: throws <code>[Permissions.GetMembersError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.getMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MemberPermissionDto[], Permissions.GetMembersError&gt;</code>, with `result.value` of type <code>[MemberPermissionDto](src/models/member-permission-dto.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMyPermissions(request: Permissions.GetMyPermissionsRequest, options?: RequestOptions): ApiPromise&lt;PermissionDto, Permissions.GetMyPermissionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current user's effective canView, canEdit, canDelete, and canAdd flags for the given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.permissions.getMyPermissions({
    resourceType: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type PermissionDto
} catch (err) {
  // TODO: Handle 'err' of type Permissions.GetMyPermissionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .getMyPermissions({ resourceType: "some example string", resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PermissionDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (workspaces, record-types, records, views) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.getMyPermissions(request)`

- **OnSuccess**: <code>[PermissionDto](src/models/permission-dto.ts)</code>
- **OnError**: throws <code>[Permissions.GetMyPermissionsError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.getMyPermissions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PermissionDto, Permissions.GetMyPermissionsError&gt;</code>, with `result.value` of type <code>[PermissionDto](src/models/permission-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMembers(request: Permissions.UpdateMembersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Permissions.UpdateMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Grants new roles, changes existing roles, or revokes access for the provided subjects. Requires MANAGE permission.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.permissions.updateMembers({
    resourceType: "some example string",
    resourceId: "some example string",
    body: {},
  });
} catch (err) {
  // TODO: Handle 'err' of type Permissions.UpdateMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.permissions
  .updateMembers({ resourceType: "some example string", resourceId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceType</code> | <code>string</code> | Type of resource (workspaces, record-types, records, views) |
| <code>resourceId</code> | <code>string</code> | ID of the resource |
| <code>body</code> | <code>[UpdateMembersRequestDto](src/models/update-members-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.permissions.updateMembers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Permissions.UpdateMembersError](src/resources/permissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.permissions.updateMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Permissions.UpdateMembersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecordTypes

> Source: [RecordTypes](src/resources/record-types.ts)

<details>
<summary><code>createRecordType(request: RecordTypes.CreateRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;RecordTypeDto2, RecordTypes.CreateRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new record type in a workspace. Subject to limits: max 100 record types per workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.createRecordType({
    workspaceId: "some example string",
    body: { displayName: "some example string" },
  });
  // TODO: Handle 'response' of type RecordTypeDto2
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.CreateRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .createRecordType({ workspaceId: "some example string", body: { displayName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordTypeDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | ID of the workspace |
| <code>sectionIndex?</code> | <code>number</code> | Zero-based index of the section to add the record type to. Defaults to 0 (first section).<br>**Default**: 0 |
| <code>body</code> | <code>[RecordTypeBaseDto](src/models/record-type-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.createRecordType(request)`

- **OnSuccess**: <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: throws <code>[RecordTypes.CreateRecordTypeError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.createRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordTypeDto2, RecordTypes.CreateRecordTypeError&gt;</code>, with `result.value` of type <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRecordType(request: RecordTypes.DeleteRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, RecordTypes.DeleteRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a record type and all its associated data, fields, and records. This action is irreversible.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recordTypes.deleteRecordType({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.DeleteRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes.deleteRecordType({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record type to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.deleteRecordType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RecordTypes.DeleteRecordTypeError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.deleteRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RecordTypes.DeleteRecordTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachRecordTypeFromWorkspace(request: RecordTypes.DetachRecordTypeFromWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;undefined, RecordTypes.DetachRecordTypeFromWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove a dynamic (global) record type usage from a workspace. The underlying global record type and its data are preserved; only the workspace association is removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recordTypes.detachRecordTypeFromWorkspace({
    workspaceId: "some example string",
    recordTypeId: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.DetachRecordTypeFromWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .detachRecordTypeFromWorkspace({ workspaceId: "some example string", recordTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | ID of the workspace |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type to detach |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.detachRecordTypeFromWorkspace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RecordTypes.DetachRecordTypeFromWorkspaceError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.detachRecordTypeFromWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RecordTypes.DetachRecordTypeFromWorkspaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGlobalRecordTypes(request: RecordTypes.GetGlobalRecordTypesRequest, options?: RequestOptions): ApiPromise&lt;CursorResponseRecordTypeDto, RecordTypes.GetGlobalRecordTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a cursor-paginated list of global record types available to attach to a specific workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.getGlobalRecordTypes({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type CursorResponseRecordTypeDto
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.GetGlobalRecordTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .getGlobalRecordTypes({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CursorResponseRecordTypeDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | ID of the workspace |
| <code>cursor?</code> | <code>string</code> | Cursor from the previous page response for fetching the next page |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (1-100, default 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.getGlobalRecordTypes(request)`

- **OnSuccess**: <code>[CursorResponseRecordTypeDto](src/models/cursor-response-record-type-dto.ts)</code>
- **OnError**: throws <code>[RecordTypes.GetGlobalRecordTypesError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.getGlobalRecordTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CursorResponseRecordTypeDto, RecordTypes.GetGlobalRecordTypesError&gt;</code>, with `result.value` of type <code>[CursorResponseRecordTypeDto](src/models/cursor-response-record-type-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecordType(request: RecordTypes.GetRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;RecordTypeDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a specific record type by its ID along with optional attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.getRecordType({ id: "some example string", attributes: ["ALL"] });
  // TODO: Handle 'response' of type RecordTypeDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .getRecordType({ id: "some example string", attributes: ["ALL"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordTypeDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record type to be retrieved |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.getRecordType(request)`

- **OnSuccess**: <code>[RecordTypeDto](src/models/record-type-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.recordTypes.getRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordTypeDto, ApiError&gt;</code>, with `result.value` of type <code>[RecordTypeDto](src/models/record-type-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecordTypes(request: RecordTypes.GetRecordTypesRequest, options?: RequestOptions): ApiPromise&lt;RecordTypeDto[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a list of record types associated with a specified workspace. If a user has view access to workspaces, they gain visibility into all record types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.getRecordTypes({
    workspaceId: "some example string",
    attributes: ["ALL"],
  });
  // TODO: Handle 'response' of type RecordTypeDto[]
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .getRecordTypes({ workspaceId: "some example string", attributes: ["ALL"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordTypeDto[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | ID of the workspace |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.getRecordTypes(request)`

- **OnSuccess**: <code>[RecordTypeDto](src/models/record-type-dto.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.recordTypes.getRecordTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordTypeDto[], ApiError&gt;</code>, with `result.value` of type <code>[RecordTypeDto](src/models/record-type-dto.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecordTypesByWorkspace(request: RecordTypes.GetRecordTypesByWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;CursorResponseRecordTypeDto, RecordTypes.GetRecordTypesByWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a cursor-paginated list of record types for a specific workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.getRecordTypesByWorkspace({ workspaceId: "some example string" });
  // TODO: Handle 'response' of type CursorResponseRecordTypeDto
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.GetRecordTypesByWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .getRecordTypesByWorkspace({ workspaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CursorResponseRecordTypeDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceId</code> | <code>string</code> | ID of the workspace |
| <code>cursor?</code> | <code>string</code> | Cursor from the previous page response for fetching the next page |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (1-100, default 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.getRecordTypesByWorkspace(request)`

- **OnSuccess**: <code>[CursorResponseRecordTypeDto](src/models/cursor-response-record-type-dto.ts)</code>
- **OnError**: throws <code>[RecordTypes.GetRecordTypesByWorkspaceError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.getRecordTypesByWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CursorResponseRecordTypeDto, RecordTypes.GetRecordTypesByWorkspaceError&gt;</code>, with `result.value` of type <code>[CursorResponseRecordTypeDto](src/models/cursor-response-record-type-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV2RecordTypesById(request: RecordTypes.GetV2RecordTypesByIdRequest, options?: RequestOptions): ApiPromise&lt;RecordTypeDto2, RecordTypes.GetV2RecordTypesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a record type by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.getV2RecordTypesById({ id: "some example string" });
  // TODO: Handle 'response' of type RecordTypeDto2
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.GetV2RecordTypesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes.getV2RecordTypesById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordTypeDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record type to be retrieved |
| <code>scopeWorkspaceId?</code> | <code>string</code> | ID of the workspace to scope dynamic field resolution for global/dynamic record types |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.getV2RecordTypesById(request)`

- **OnSuccess**: <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: throws <code>[RecordTypes.GetV2RecordTypesByIdError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.getV2RecordTypesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordTypeDto2, RecordTypes.GetV2RecordTypesByIdError&gt;</code>, with `result.value` of type <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchRecordType(request: RecordTypes.PatchRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;RecordTypeDto2, RecordTypes.PatchRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update a record type using PATCH (merge-patch semantics). Only provided fields will be updated; omitted fields remain unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.patchRecordType({
    id: "some example string",
    body: { displayName: "some example string" },
  });
  // TODO: Handle 'response' of type RecordTypeDto2
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.PatchRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .patchRecordType({ id: "some example string", body: { displayName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordTypeDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record type to be patched |
| <code>scopeWorkspaceId?</code> | <code>string</code> | For global record types, the workspace whose default-permission rule is set when permissionSettings is provided. Defaults to the primary workspace; ignored for regular record types. |
| <code>body</code> | <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.patchRecordType(request)`

- **OnSuccess**: <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: throws <code>[RecordTypes.PatchRecordTypeError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.patchRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordTypeDto2, RecordTypes.PatchRecordTypeError&gt;</code>, with `result.value` of type <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRecordType(request: RecordTypes.UpdateRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;RecordTypeDto2, RecordTypes.UpdateRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing record type using PUT (full replacement). All fields not provided in the request will be set to null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recordTypes.updateRecordType({
    id: "some example string",
    body: { displayName: "some example string" },
  });
  // TODO: Handle 'response' of type RecordTypeDto2
} catch (err) {
  // TODO: Handle 'err' of type RecordTypes.UpdateRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recordTypes
  .updateRecordType({ id: "some example string", body: { displayName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordTypeDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record type to be updated |
| <code>scopeWorkspaceId?</code> | <code>string</code> | For global record types, the workspace whose default-permission rule is set when permissionSettings is provided. Defaults to the primary workspace; ignored for regular record types. |
| <code>body</code> | <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recordTypes.updateRecordType(request)`

- **OnSuccess**: <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: throws <code>[RecordTypes.UpdateRecordTypeError](src/resources/record-types.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recordTypes.updateRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordTypeDto2, RecordTypes.UpdateRecordTypeError&gt;</code>, with `result.value` of type <code>[RecordTypeDto2](src/models/record-type-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Records

> Source: [Records](src/resources/records.ts)

<details>
<summary><code>bulkCreateRecords(request: Records.BulkCreateRecordsRequest, options?: RequestOptions): ApiPromise&lt;RecordBulkResponseDto, Records.BulkCreateRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create multiple records in a record type in a single request. Limited to 100 records per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.bulkCreateRecords({
    recordTypeId: "some example string",
    body: [{}],
  });
  // TODO: Handle 'response' of type RecordBulkResponseDto
} catch (err) {
  // TODO: Handle 'err' of type Records.BulkCreateRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .bulkCreateRecords({ recordTypeId: "some example string", body: [{}] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordBulkResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support in response (field keys will be aliases instead of IDs)<br>**Default**: false |
| <code>body</code> | <code>[RecordBaseDto](src/models/record-base-dto.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.bulkCreateRecords(request)`

- **OnSuccess**: <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: throws <code>[Records.BulkCreateRecordsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.bulkCreateRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordBulkResponseDto, Records.BulkCreateRecordsError&gt;</code>, with `result.value` of type <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkDeleteRecords(request: Records.BulkDeleteRecordsRequest, options?: RequestOptions): ApiPromise&lt;RecordBulkResponseDto, Records.BulkDeleteRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete multiple records by their IDs in a single request. Limited to 100 records per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.bulkDeleteRecords({
    recordTypeId: "some example string",
    body: { ids: ["some example string"] },
  });
  // TODO: Handle 'response' of type RecordBulkResponseDto
} catch (err) {
  // TODO: Handle 'err' of type Records.BulkDeleteRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .bulkDeleteRecords({ recordTypeId: "some example string", body: { ids: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordBulkResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>body</code> | <code>[BulkDeleteRequestDto](src/models/bulk-delete-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.bulkDeleteRecords(request)`

- **OnSuccess**: <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: throws <code>[Records.BulkDeleteRecordsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.bulkDeleteRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordBulkResponseDto, Records.BulkDeleteRecordsError&gt;</code>, with `result.value` of type <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkPatchRecords(request: Records.BulkPatchRecordsRequest, options?: RequestOptions): ApiPromise&lt;RecordBulkResponseDto, Records.BulkPatchRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update multiple records using PATCH semantics (merge-patch). Only provided fields are updated; omitted fields remain unchanged. Each record must include an id. Limited to 100 records per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.bulkPatchRecords({ recordTypeId: "some example string", body: [{}] });
  // TODO: Handle 'response' of type RecordBulkResponseDto
} catch (err) {
  // TODO: Handle 'err' of type Records.BulkPatchRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .bulkPatchRecords({ recordTypeId: "some example string", body: [{}] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordBulkResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support in response (field keys will be aliases instead of IDs)<br>**Default**: false |
| <code>body</code> | <code>[RecordBaseDto](src/models/record-base-dto.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.bulkPatchRecords(request)`

- **OnSuccess**: <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: throws <code>[Records.BulkPatchRecordsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.bulkPatchRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordBulkResponseDto, Records.BulkPatchRecordsError&gt;</code>, with `result.value` of type <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>bulkUpdateRecords(request: Records.BulkUpdateRecordsRequest, options?: RequestOptions): ApiPromise&lt;RecordBulkResponseDto, Records.BulkUpdateRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update multiple records using PUT semantics (full replacement). All fields not provided will be set to null. Each record must include an id. Limited to 100 records per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.bulkUpdateRecords({
    recordTypeId: "some example string",
    body: [{}],
  });
  // TODO: Handle 'response' of type RecordBulkResponseDto
} catch (err) {
  // TODO: Handle 'err' of type Records.BulkUpdateRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .bulkUpdateRecords({ recordTypeId: "some example string", body: [{}] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordBulkResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support in response (field keys will be aliases instead of IDs)<br>**Default**: false |
| <code>body</code> | <code>[RecordBaseDto](src/models/record-base-dto.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.bulkUpdateRecords(request)`

- **OnSuccess**: <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: throws <code>[Records.BulkUpdateRecordsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.bulkUpdateRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordBulkResponseDto, Records.BulkUpdateRecordsError&gt;</code>, with `result.value` of type <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRecord(request: Records.CreateRecordRequest, options?: RequestOptions): ApiPromise&lt;RecordDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new record with the given details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.createRecord({ body: {} });
  // TODO: Handle 'response' of type RecordDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.createRecord({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[RecordDto](src/models/record-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.createRecord(request)`

- **OnSuccess**: <code>[RecordDto](src/models/record-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.records.createRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto, ApiError&gt;</code>, with `result.value` of type <code>[RecordDto](src/models/record-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRecord(request: Records.DeleteRecordRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a specific record by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.records.deleteRecord({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.deleteRecord({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.deleteRecord(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.records.deleteRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThumbnail(request: Records.DeleteThumbnailRequest, options?: RequestOptions): ApiPromise&lt;undefined, Records.DeleteThumbnailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove the record's thumbnail. Idempotent — succeeds with 204 even when no thumbnail is set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.records.deleteThumbnail({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Records.DeleteThumbnailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.deleteThumbnail({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.deleteThumbnail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Records.DeleteThumbnailError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.deleteThumbnail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Records.DeleteThumbnailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteV2RecordsById(request: Records.DeleteV2RecordsByIdRequest, options?: RequestOptions): ApiPromise&lt;undefined, Records.DeleteV2RecordsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a record by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.records.deleteV2RecordsById({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Records.DeleteV2RecordsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.deleteV2RecordsById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.deleteV2RecordsById(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Records.DeleteV2RecordsByIdError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.deleteV2RecordsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Records.DeleteV2RecordsByIdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHistory(request: Records.GetHistoryRequest, options?: RequestOptions): ApiPromise&lt;CursorResponseHistoryEntryDto, Records.GetHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a cursor-paginated list of field change events for a specific record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.getHistory({ id: "some example string" });
  // TODO: Handle 'response' of type CursorResponseHistoryEntryDto
} catch (err) {
  // TODO: Handle 'err' of type Records.GetHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.getHistory({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CursorResponseHistoryEntryDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record |
| <code>cursor?</code> | <code>string</code> | Cursor from the previous page response for fetching the next page |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (1-50, default 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.getHistory(request)`

- **OnSuccess**: <code>[CursorResponseHistoryEntryDto](src/models/cursor-response-history-entry-dto.ts)</code>
- **OnError**: throws <code>[Records.GetHistoryError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.getHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CursorResponseHistoryEntryDto, Records.GetHistoryError&gt;</code>, with `result.value` of type <code>[CursorResponseHistoryEntryDto](src/models/cursor-response-history-entry-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecord(request: Records.GetRecordRequest, options?: RequestOptions): ApiPromise&lt;RecordDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a specific record by its ID along with optional attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.getRecord({ id: "some example string", attributes: ["ALL"] });
  // TODO: Handle 'response' of type RecordDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .getRecord({ id: "some example string", attributes: ["ALL"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be retrieved |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.getRecord(request)`

- **OnSuccess**: <code>[RecordDto](src/models/record-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.records.getRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto, ApiError&gt;</code>, with `result.value` of type <code>[RecordDto](src/models/record-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecordsByRecordType(request: Records.GetRecordsByRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;PageRecordDto, Records.GetRecordsByRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a page-based paginated list of records for a specific record type. Uses standard page/size query parameters (default page=0, size=20, sorted by createdAt).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.getRecordsByRecordType({ recordTypeId: "some example string" });
  // TODO: Handle 'response' of type PageRecordDto
} catch (err) {
  // TODO: Handle 'err' of type Records.GetRecordsByRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .getRecordsByRecordType({ recordTypeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PageRecordDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>page?</code> | <code>number</code> | Zero-based page index (0..N)<br>**Default**: 0 |
| <code>size?</code> | <code>number</code> | The size of the page to be returned<br>**Default**: 20 |
| <code>sort?</code> | <code>string[]</code> | Sorting criteria in the format: property,(asc\|desc). Default sort order is ascending. Multiple sort criteria are supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.getRecordsByRecordType(request)`

- **OnSuccess**: <code>[PageRecordDto](src/models/page-record-dto.ts)</code>
- **OnError**: throws <code>[Records.GetRecordsByRecordTypeError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.getRecordsByRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PageRecordDto, Records.GetRecordsByRecordTypeError&gt;</code>, with `result.value` of type <code>[PageRecordDto](src/models/page-record-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV2RecordTypesByRecordTypeIdRecordsSearch(request: Records.GetV2RecordTypesByRecordTypeIdRecordsSearchRequest, options?: RequestOptions): ApiPromise&lt;RecordSearchPageDto, Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search records using query parameters. Accepts a JSON filter string using the composite filter pattern, field projection, and alias-based field access. Returns page-based paginated records along with group information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.getV2RecordTypesByRecordTypeIdRecordsSearch({
    recordTypeId: "some example string",
    groupingFieldIds: ["F693ab1c96f11ea3f4175e000,F693ab1c96f11ea3f4175e001"],
    scopeWorkspaceIds: ["Ws123,Ws456"],
    globalRecordTypeWorkspaceFieldId: "F693ab1c96f11ea3f4175e717",
    fieldIds: ["F693ab1c96f11ea3f4175e710,F693ab1c96f11ea3f4175e711"],
    fieldAliases: ["name,description"],
  });
  // TODO: Handle 'response' of type RecordSearchPageDto
} catch (err) {
  // TODO: Handle 'err' of type Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .getV2RecordTypesByRecordTypeIdRecordsSearch({
    recordTypeId: "some example string",
    groupingFieldIds: ["F693ab1c96f11ea3f4175e000,F693ab1c96f11ea3f4175e001"],
    scopeWorkspaceIds: ["Ws123,Ws456"],
    globalRecordTypeWorkspaceFieldId: "F693ab1c96f11ea3f4175e717",
    fieldIds: ["F693ab1c96f11ea3f4175e710,F693ab1c96f11ea3f4175e711"],
    fieldAliases: ["name,description"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordSearchPageDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>recordTypeAlias?</code> | <code>string</code> | Alias of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support in response (field keys will be aliases instead of IDs)<br>**Default**: false |
| <code>filter?</code> | <code>string</code> | JSON filter using the composite filter pattern. Example: {"operator":"AND","conditions":[{"fieldId":"status","condition":"IS","value":"Active"}]} |
| <code>groupingFieldIds?</code> | <code>string[]</code> | List of field IDs to group results by |
| <code>scopeWorkspaceIds?</code> | <code>string[]</code> | List of workspace IDs to scope the search to (for global record types) |
| <code>globalRecordTypeWorkspaceFieldId?</code> | <code>string</code> | ID of the global record type workspace field (for global record types) |
| <code>fieldIds?</code> | <code>string[]</code> | List of field IDs to include in the record's data |
| <code>fieldAliases?</code> | <code>string[]</code> | List of field aliases to include in the record's data |
| <code>page?</code> | <code>number</code> | Zero-based page index (0..N)<br>**Default**: 0 |
| <code>size?</code> | <code>number</code> | The size of the page to be returned<br>**Default**: 100 |
| <code>sort?</code> | <code>string[]</code> | Sorting criteria in the format: property,(asc\|desc). Default sort order is ascending. Multiple sort criteria are supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.getV2RecordTypesByRecordTypeIdRecordsSearch(request)`

- **OnSuccess**: <code>[RecordSearchPageDto](src/models/record-search-page-dto.ts)</code>
- **OnError**: throws <code>[Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.getV2RecordTypesByRecordTypeIdRecordsSearch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordSearchPageDto, Records.GetV2RecordTypesByRecordTypeIdRecordsSearchError&gt;</code>, with `result.value` of type <code>[RecordSearchPageDto](src/models/record-search-page-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV2RecordsById(request: Records.GetV2RecordsByIdRequest, options?: RequestOptions): ApiPromise&lt;RecordDto2, Records.GetV2RecordsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a record by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.getV2RecordsById({ id: "some example string" });
  // TODO: Handle 'response' of type RecordDto2
} catch (err) {
  // TODO: Handle 'err' of type Records.GetV2RecordsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.getV2RecordsById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be retrieved |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.getV2RecordsById(request)`

- **OnSuccess**: <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: throws <code>[Records.GetV2RecordsByIdError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.getV2RecordsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto2, Records.GetV2RecordsByIdError&gt;</code>, with `result.value` of type <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>moveRecords(request: Records.MoveRecordsRequest, options?: RequestOptions): ApiPromise&lt;RecordBulkResponseDto, Records.MoveRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reorder one or more records within a record type by specifying where to place them. Provide exactly one of putAfterRecordId (place after) or putBeforeRecordId (place before). Maximum 100 records per request. Requires EDIT permission on the record type. Move is all-or-nothing: on failure, no records are reordered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.moveRecords({
    recordTypeId: "some example string",
    body: { recordIds: ["some example string"] },
  });
  // TODO: Handle 'response' of type RecordBulkResponseDto
} catch (err) {
  // TODO: Handle 'err' of type Records.MoveRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .moveRecords({ recordTypeId: "some example string", body: { recordIds: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordBulkResponseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>body</code> | <code>[MoveRecordsRequestDto](src/models/move-records-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.moveRecords(request)`

- **OnSuccess**: <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: throws <code>[Records.MoveRecordsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.moveRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordBulkResponseDto, Records.MoveRecordsError&gt;</code>, with `result.value` of type <code>[RecordBulkResponseDto](src/models/record-bulk-response-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchRecord(request: Records.PatchRecordRequest, options?: RequestOptions): ApiPromise&lt;RecordDto2, Records.PatchRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update an existing record using PATCH (merge-patch semantics). Only provided fields will be updated; omitted fields remain unchanged. Setting a field value to JSON null (e.g. {"data":{"F123":null}}) explicitly clears that field; omitting the key leaves the field untouched. For list-type fields (connections, multi-select), you can use operational updates: [{"op": "add", "value": [...]}, {"op": "remove", "value": [...]}].

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.patchRecord({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type RecordDto2
} catch (err) {
  // TODO: Handle 'err' of type Records.PatchRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.patchRecord({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be patched |
| <code>body</code> | <code>[RecordBaseDto](src/models/record-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.patchRecord(request)`

- **OnSuccess**: <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: throws <code>[Records.PatchRecordError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.patchRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto2, Records.PatchRecordError&gt;</code>, with `result.value` of type <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV2RecordTypesByRecordTypeIdRecords(request: Records.PostV2RecordTypesByRecordTypeIdRecordsRequest, options?: RequestOptions): ApiPromise&lt;RecordDto2, Records.PostV2RecordTypesByRecordTypeIdRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new record in a record type. Subject to limits: max 25,000 records per record type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.postV2RecordTypesByRecordTypeIdRecords({
    recordTypeId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type RecordDto2
} catch (err) {
  // TODO: Handle 'err' of type Records.PostV2RecordTypesByRecordTypeIdRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .postV2RecordTypesByRecordTypeIdRecords({ recordTypeId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>body</code> | <code>[RecordBaseDto](src/models/record-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.postV2RecordTypesByRecordTypeIdRecords(request)`

- **OnSuccess**: <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: throws <code>[Records.PostV2RecordTypesByRecordTypeIdRecordsError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.postV2RecordTypesByRecordTypeIdRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto2, Records.PostV2RecordTypesByRecordTypeIdRecordsError&gt;</code>, with `result.value` of type <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postV2RecordTypesByRecordTypeIdRecordsSearch(request: Records.PostV2RecordTypesByRecordTypeIdRecordsSearchRequest, options?: RequestOptions): ApiPromise&lt;RecordSearchPageDto, Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search records using the composite filter pattern with strongly-typed conditions. Supports recursive AND/OR filter nesting, sorting, grouping, field projection, and alias-based field access. Returns page-based paginated records along with group information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.postV2RecordTypesByRecordTypeIdRecordsSearch({
    recordTypeId: "some example string",
    fieldIds: ["F693ab1c96f11ea3f4175e710,F693ab1c96f11ea3f4175e711"],
    fieldAliases: ["name,description"],
    body: {},
  });
  // TODO: Handle 'response' of type RecordSearchPageDto
} catch (err) {
  // TODO: Handle 'err' of type Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .postV2RecordTypesByRecordTypeIdRecordsSearch({
    recordTypeId: "some example string",
    fieldIds: ["F693ab1c96f11ea3f4175e710,F693ab1c96f11ea3f4175e711"],
    fieldAliases: ["name,description"],
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordSearchPageDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support in response (field keys will be aliases instead of IDs)<br>**Default**: false |
| <code>fieldIds?</code> | <code>string[]</code> | List of field IDs to include in the record's data |
| <code>fieldAliases?</code> | <code>string[]</code> | List of field aliases to include in the record's data |
| <code>page?</code> | <code>number</code> | Zero-based page index (0..N)<br>**Default**: 0 |
| <code>size?</code> | <code>number</code> | The size of the page to be returned<br>**Default**: 100 |
| <code>sort?</code> | <code>string[]</code> | Sorting criteria in the format: property,(asc\|desc). Default sort order is ascending. Multiple sort criteria are supported. |
| <code>body</code> | <code>[RecordSearchRequestDto](src/models/record-search-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.postV2RecordTypesByRecordTypeIdRecordsSearch(request)`

- **OnSuccess**: <code>[RecordSearchPageDto](src/models/record-search-page-dto.ts)</code>
- **OnError**: throws <code>[Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.postV2RecordTypesByRecordTypeIdRecordsSearch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordSearchPageDto, Records.PostV2RecordTypesByRecordTypeIdRecordsSearchError&gt;</code>, with `result.value` of type <code>[RecordSearchPageDto](src/models/record-search-page-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putV2RecordsById(request: Records.PutV2RecordsByIdRequest, options?: RequestOptions): ApiPromise&lt;RecordDto2, Records.PutV2RecordsByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing record using PUT (full replacement). All fields not provided in the request will be set to null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.putV2RecordsById({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type RecordDto2
} catch (err) {
  // TODO: Handle 'err' of type Records.PutV2RecordsByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.putV2RecordsById({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be updated |
| <code>body</code> | <code>[RecordBaseDto](src/models/record-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.putV2RecordsById(request)`

- **OnSuccess**: <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: throws <code>[Records.PutV2RecordsByIdError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.putV2RecordsById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto2, Records.PutV2RecordsByIdError&gt;</code>, with `result.value` of type <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchRecordsGet(request?: Records.SearchRecordsGetRequest, options?: RequestOptions): ApiPromise&lt;GroupedRecordsDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for records based on specific field values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.searchRecordsGet({ attributes: ["ALL"] });
  // TODO: Handle 'response' of type GroupedRecordsDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.searchRecordsGet({ attributes: ["ALL"] }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupedRecordsDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId?</code> | <code>string</code> | Id of the record type |
| <code>recordTypeAlias?</code> | <code>string</code> | Alias of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support |
| <code>filters?</code> | <code>string</code> | Filters |
| <code>groupingFieldIds?</code> | <code>string[]</code> | Grouping field ids |
| <code>offset?</code> | <code>number</code> | Offset<br>**Default**: 0 |
| <code>limit?</code> | <code>number</code> | Limit<br>**Default**: 500 |
| <code>rowOrderViewId?</code> | <code>string</code> | Row order view id |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.searchRecordsGet(request)`

- **OnSuccess**: <code>[GroupedRecordsDto](src/models/grouped-records-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.records.searchRecordsGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupedRecordsDto, ApiError&gt;</code>, with `result.value` of type <code>[GroupedRecordsDto](src/models/grouped-records-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchRecordsPost(request: Records.SearchRecordsPostRequest, options?: RequestOptions): ApiPromise&lt;GroupedRecordsDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for records based on specific field values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.searchRecordsPost({ attributes: ["ALL"], body: {} });
  // TODO: Handle 'response' of type GroupedRecordsDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.searchRecordsPost({ attributes: ["ALL"], body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GroupedRecordsDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeAlias?</code> | <code>string</code> | Alias of the record type |
| <code>aliased?</code> | <code>boolean</code> | Flag to include alias support |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |
| <code>body</code> | <code>[RecordSearchDto](src/models/record-search-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.searchRecordsPost(request)`

- **OnSuccess**: <code>[GroupedRecordsDto](src/models/grouped-records-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.records.searchRecordsPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GroupedRecordsDto, ApiError&gt;</code>, with `result.value` of type <code>[GroupedRecordsDto](src/models/grouped-records-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRecord(request: Records.UpdateRecordRequest, options?: RequestOptions): ApiPromise&lt;RecordDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing record with the given ID and details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.updateRecord({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type RecordDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records.updateRecord({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record to be updated |
| <code>body</code> | <code>[RecordDto](src/models/record-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.updateRecord(request)`

- **OnSuccess**: <code>[RecordDto](src/models/record-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.records.updateRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto, ApiError&gt;</code>, with `result.value` of type <code>[RecordDto](src/models/record-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadThumbnail(request: Records.UploadThumbnailRequest, options?: RequestOptions): ApiPromise&lt;RecordDto2, Records.UploadThumbnailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replace the record's thumbnail with the uploaded image. Each successful upload produces a new URL, even for identical content.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.records.uploadThumbnail({
    id: "some example string",
    file: new Uint8Array(),
  });
  // TODO: Handle 'response' of type RecordDto2
} catch (err) {
  // TODO: Handle 'err' of type Records.UploadThumbnailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.records
  .uploadThumbnail({ id: "some example string", file: new Uint8Array() })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RecordDto2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the record |
| <code>file</code> | <code>FileInput</code> | PNG or JPEG image file |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.records.uploadThumbnail(request)`

- **OnSuccess**: <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: throws <code>[Records.UploadThumbnailError](src/resources/records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.records.uploadThumbnail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RecordDto2, Records.UploadThumbnailError&gt;</code>, with `result.value` of type <code>[RecordDto2](src/models/record-dto2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Views

> Source: [Views](src/resources/views.ts)

<details>
<summary><code>createView(request: Views.CreateViewRequest, options?: RequestOptions): ApiPromise&lt;ViewDto, Views.CreateViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new view for a record type. Subject to limits: max 100 personal views per record type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.views.createView({
    recordTypeId: "some example string",
    body: { name: "some example string", type: TypeWorkfrontPlanningApiVersion2ViewsApi.Table },
  });
  // TODO: Handle 'response' of type ViewDto
} catch (err) {
  // TODO: Handle 'err' of type Views.CreateViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.views
  .createView({
    recordTypeId: "some example string",
    body: { name: "some example string", type: TypeWorkfrontPlanningApiVersion2ViewsApi.Table },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ViewDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>body</code> | <code>[ViewDto](src/models/view-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.views.createView(request)`

- **OnSuccess**: <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: throws <code>[Views.CreateViewError](src/resources/views.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.views.createView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ViewDto, Views.CreateViewError&gt;</code>, with `result.value` of type <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteView(request: Views.DeleteViewRequest, options?: RequestOptions): ApiPromise&lt;undefined, Views.DeleteViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a view by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.views.deleteView({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Views.DeleteViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.views.deleteView({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the view to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.views.deleteView(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Views.DeleteViewError](src/resources/views.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.views.deleteView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Views.DeleteViewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getView(request: Views.GetViewRequest, options?: RequestOptions): ApiPromise&lt;ViewDto, Views.GetViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a view by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.views.getView({ id: "some example string" });
  // TODO: Handle 'response' of type ViewDto
} catch (err) {
  // TODO: Handle 'err' of type Views.GetViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.views.getView({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ViewDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the view to be retrieved |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.views.getView(request)`

- **OnSuccess**: <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: throws <code>[Views.GetViewError](src/resources/views.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.views.getView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ViewDto, Views.GetViewError&gt;</code>, with `result.value` of type <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getViewsByRecordType(request: Views.GetViewsByRecordTypeRequest, options?: RequestOptions): ApiPromise&lt;CursorResponseViewDto, Views.GetViewsByRecordTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a cursor-paginated list of views for a specific record type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.views.getViewsByRecordType({ recordTypeId: "some example string" });
  // TODO: Handle 'response' of type CursorResponseViewDto
} catch (err) {
  // TODO: Handle 'err' of type Views.GetViewsByRecordTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.views.getViewsByRecordType({ recordTypeId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CursorResponseViewDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>recordTypeId</code> | <code>string</code> | ID of the record type |
| <code>cursor?</code> | <code>string</code> | Cursor from the previous page response for fetching the next page |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (1-100, default 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.views.getViewsByRecordType(request)`

- **OnSuccess**: <code>[CursorResponseViewDto](src/models/cursor-response-view-dto.ts)</code>
- **OnError**: throws <code>[Views.GetViewsByRecordTypeError](src/resources/views.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.views.getViewsByRecordType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CursorResponseViewDto, Views.GetViewsByRecordTypeError&gt;</code>, with `result.value` of type <code>[CursorResponseViewDto](src/models/cursor-response-view-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchView(request: Views.PatchViewRequest, options?: RequestOptions): ApiPromise&lt;ViewDto, Views.PatchViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update a view using PATCH (merge-patch semantics). Only provided fields will be updated; omitted fields remain unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.views.patchView({
    id: "some example string",
    body: { name: "some example string", type: TypeWorkfrontPlanningApiVersion2ViewsApi.Table },
  });
  // TODO: Handle 'response' of type ViewDto
} catch (err) {
  // TODO: Handle 'err' of type Views.PatchViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.views
  .patchView({
    id: "some example string",
    body: { name: "some example string", type: TypeWorkfrontPlanningApiVersion2ViewsApi.Table },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ViewDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the view to be patched |
| <code>body</code> | <code>[ViewDto](src/models/view-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.views.patchView(request)`

- **OnSuccess**: <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: throws <code>[Views.PatchViewError](src/resources/views.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.views.patchView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ViewDto, Views.PatchViewError&gt;</code>, with `result.value` of type <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateView(request: Views.UpdateViewRequest, options?: RequestOptions): ApiPromise&lt;ViewDto, Views.UpdateViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing view using PUT (full replacement). All fields not provided in the request will be set to null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.views.updateView({
    id: "some example string",
    body: { name: "some example string", type: TypeWorkfrontPlanningApiVersion2ViewsApi.Table },
  });
  // TODO: Handle 'response' of type ViewDto
} catch (err) {
  // TODO: Handle 'err' of type Views.UpdateViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.views
  .updateView({
    id: "some example string",
    body: { name: "some example string", type: TypeWorkfrontPlanningApiVersion2ViewsApi.Table },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ViewDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the view to be updated |
| <code>body</code> | <code>[ViewDto](src/models/view-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.views.updateView(request)`

- **OnSuccess**: <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: throws <code>[Views.UpdateViewError](src/resources/views.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.views.updateView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ViewDto, Views.UpdateViewError&gt;</code>, with `result.value` of type <code>[ViewDto](src/models/view-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workspaces

> Source: [Workspaces](src/resources/workspaces.ts)

<details>
<summary><code>createWorkspace(request: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;WorkspaceBaseDto, Workspaces.CreateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createWorkspace({ body: {} });
  // TODO: Handle 'response' of type WorkspaceBaseDto
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.createWorkspace({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkspaceBaseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createWorkspace(request)`

- **OnSuccess**: <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkspaceBaseDto, Workspaces.CreateWorkspaceError&gt;</code>, with `result.value` of type <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Workspaces.DeleteWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a workspace by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workspaces.deleteWorkspace({ id: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.deleteWorkspace({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the workspace to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteWorkspace(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Workspaces.DeleteWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Workspaces.DeleteWorkspaceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV2Workspaces(request?: Workspaces.GetV2WorkspacesRequest, options?: RequestOptions): ApiPromise&lt;CursorResponseWorkspaceDto, Workspaces.GetV2WorkspacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a cursor-paginated list of all workspaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getV2Workspaces();
  // TODO: Handle 'response' of type CursorResponseWorkspaceDto
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetV2WorkspacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.getV2Workspaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CursorResponseWorkspaceDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cursor?</code> | <code>string</code> | Cursor from the previous page response for fetching the next page |
| <code>limit?</code> | <code>number</code> | Maximum number of items to return per page (1-50, default 20)<br>**Default**: 20 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getV2Workspaces(request)`

- **OnSuccess**: <code>[CursorResponseWorkspaceDto](src/models/cursor-response-workspace-dto.ts)</code>
- **OnError**: throws <code>[Workspaces.GetV2WorkspacesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getV2Workspaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CursorResponseWorkspaceDto, Workspaces.GetV2WorkspacesError&gt;</code>, with `result.value` of type <code>[CursorResponseWorkspaceDto](src/models/cursor-response-workspace-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getV2WorkspacesById(request: Workspaces.GetV2WorkspacesByIdRequest, options?: RequestOptions): ApiPromise&lt;WorkspaceBaseDto, Workspaces.GetV2WorkspacesByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a workspace by its ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getV2WorkspacesById({ id: "some example string" });
  // TODO: Handle 'response' of type WorkspaceBaseDto
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.GetV2WorkspacesByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.getV2WorkspacesById({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkspaceBaseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the workspace to be retrieved |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getV2WorkspacesById(request)`

- **OnSuccess**: <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: throws <code>[Workspaces.GetV2WorkspacesByIdError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.getV2WorkspacesById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkspaceBaseDto, Workspaces.GetV2WorkspacesByIdError&gt;</code>, with `result.value` of type <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkspace(request: Workspaces.GetWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;WorkspaceDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a workspace by its ID along with optional attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getWorkspace({ id: "some example string", attributes: ["ALL"] });
  // TODO: Handle 'response' of type WorkspaceDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .getWorkspace({ id: "some example string", attributes: ["ALL"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkspaceDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the workspace to be retrieved |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getWorkspace(request)`

- **OnSuccess**: <code>[WorkspaceDto](src/models/workspace-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.workspaces.getWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkspaceDto, ApiError&gt;</code>, with `result.value` of type <code>[WorkspaceDto](src/models/workspace-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkspaces(request?: Workspaces.GetWorkspacesRequest, options?: RequestOptions): ApiPromise&lt;WorkspaceListDto, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve a list of all workspaces along with optional attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.getWorkspaces({ attributes: ["ALL"] });
  // TODO: Handle 'response' of type WorkspaceListDto
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.getWorkspaces({ attributes: ["ALL"] }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkspaceListDto
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attributes?</code> | <code>string[]</code> | List of attributes to be included in the response |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.getWorkspaces(request)`

- **OnSuccess**: <code>[WorkspaceListDto](src/models/workspace-list-dto.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.workspaces.getWorkspaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkspaceListDto, ApiError&gt;</code>, with `result.value` of type <code>[WorkspaceListDto](src/models/workspace-list-dto.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchWorkspace(request: Workspaces.PatchWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;WorkspaceBaseDto, Workspaces.PatchWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially update a workspace using PATCH (merge-patch semantics). Only provided fields will be updated; omitted fields remain unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.patchWorkspace({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type WorkspaceBaseDto
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.PatchWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.patchWorkspace({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkspaceBaseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the workspace to be patched |
| <code>body</code> | <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.patchWorkspace(request)`

- **OnSuccess**: <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: throws <code>[Workspaces.PatchWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.patchWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkspaceBaseDto, Workspaces.PatchWorkspaceError&gt;</code>, with `result.value` of type <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;WorkspaceBaseDto, Workspaces.UpdateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing workspace using PUT (full replacement). All fields not provided in the request will be set to null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateWorkspace({ id: "some example string", body: {} });
  // TODO: Handle 'response' of type WorkspaceBaseDto
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.updateWorkspace({ id: "some example string", body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WorkspaceBaseDto
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | ID of the workspace to be updated |
| <code>body</code> | <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateWorkspace(request)`

- **OnSuccess**: <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WorkspaceBaseDto, Workspaces.UpdateWorkspaceError&gt;</code>, with `result.value` of type <code>[WorkspaceBaseDto](src/models/workspace-base-dto.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WorkfrontError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

