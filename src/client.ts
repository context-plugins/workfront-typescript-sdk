import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Fields } from "./resources/fields.js";
import { Permissions } from "./resources/permissions.js";
import { RecordTypes } from "./resources/record-types.js";
import { Records } from "./resources/records.js";
import { Views } from "./resources/views.js";
import { Workspaces } from "./resources/workspaces.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * This is Workfront Planning Service API documentation. Workfront Planning Service is responsible
 * for creating and managing new workspace, field, record, record type objects across the Workfront
 * application and Adobe DX infrastructure.
 */
export class WorkfrontClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  #fields?: Fields;
  #permissions?: Permissions;
  #recordTypes?: RecordTypes;
  #records?: Records;
  #views?: Views;
  #workspaces?: Workspaces;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "WORKFRONT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "WorkfrontClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);
  }

  /**
   * Field management. Per-record-type quotas: max 500 fields total; max 20 PARAGRAPH (long-text)
   * fields; max 20 FORMULA fields; max 30 REFERENCE fields. Field display names must be unique
   * within a record type and capped at 256 characters. Formula expressions: max 50,000 characters;
   * lookup depth: max 5.
   */
  get fields(): Fields {
    return (this.#fields ??= new Fields(this.#rawClient, this.#servers));
  }

  /**
   * Resource permissions, member management, and access requests.
   */
  get permissions(): Permissions {
    return (this.#permissions ??= new Permissions(this.#rawClient, this.#servers));
  }

  /**
   * Record Type Controller
   */
  get recordTypes(): RecordTypes {
    return (this.#recordTypes ??= new RecordTypes(this.#rawClient, this.#servers));
  }

  /**
   * Record Controller
   */
  get records(): Records {
    return (this.#records ??= new Records(this.#rawClient, this.#servers));
  }

  /**
   * View management. Limits: max 100 personal views per record type; max 255 characters for view
   * name.
   */
  get views(): Views {
    return (this.#views ??= new Views(this.#rawClient, this.#servers));
  }

  /**
   * Workspace Controller
   */
  get workspaces(): Workspaces {
    return (this.#workspaces ??= new Workspaces(this.#rawClient, this.#servers));
  }
}
