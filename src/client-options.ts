import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions;

type ServerOptions = {
  /** Workfront Planning Service Url */
  readonly serverOptions?: {
    baseUrl?: string;
    /** @default "customer-domainDefaultValue" */
    customerDomain?: string;
  };
};
