import { XQUARE_ISSUE_TYPE } from "./type";

export type XQUARE_ISSUE_FORM_SCHEMA<T extends keyof typeof XQUARE_ISSUE_FORM_FACTORY> =
  ReturnType<(typeof XQUARE_ISSUE_FORM_FACTORY)[T]>;

export const XQUARE_ISSUE_FORM_FACTORY = {
  // Login, token, session, or identity verification failed.
  [XQUARE_ISSUE_TYPE.XQUARE_AUTHENTICATION_FAILED]: () => ({
    title: "" as string,
    description: "" as string,
    account: "" as string,
    occurredAt: new Date(),
  }),

  // Permission, role, policy, or access control issue after authentication.
  [XQUARE_ISSUE_TYPE.XQUARE_AUTHORIZATION_FAILED]: () => ({
    title: "" as string,
    description: "" as string,
    account: "" as string,
    occurredAt: new Date(),
  }),

  // TLS/SSL certificate expired, invalid, misconfigured, or near expiration.
  [XQUARE_ISSUE_TYPE.XQUARE_CERTIFICATE_EXPIRED]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    occurredAt: new Date(),
  }),

  // Invalid, missing, or incorrect configuration.
  [XQUARE_ISSUE_TYPE.XQUARE_CONFIGURATION_ERROR]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
  }),

  // Database connection, query, migration, or data consistency issue.
  [XQUARE_ISSUE_TYPE.XQUARE_DATABASE_ERROR]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
  }),

  // Deployment failed before completion, including build, release, or pipeline errors.
  [XQUARE_ISSUE_TYPE.XQUARE_DEPLOYMENT_FAILED]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    occurredAt: new Date(),
  }),

  // Rollback is required, failed, or caused an issue.
  [XQUARE_ISSUE_TYPE.XQUARE_DEPLOYMENT_ROLLBACK]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    deploy: "" as string,
  }),

  // Deployment completed or is running, but takes unusually long.
  [XQUARE_ISSUE_TYPE.XQUARE_DEPLOYMENT_SLOW]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    occurredAt: new Date(),
  }),

  // Request for a new feature or product improvement.
  [XQUARE_ISSUE_TYPE.XQUARE_FEATURE_REQUEST]: () => ({
    title: "" as string,
    description: "" as string,
  }),

  // General question that does not indicate a technical incident.
  [XQUARE_ISSUE_TYPE.XQUARE_GENERAL_INQUIRY]: () => ({
    title: "" as string,
    description: "" as string,
  }),

  // DNS, routing, firewall, connectivity, or external network issue.
  [XQUARE_ISSUE_TYPE.XQUARE_NETWORK_ERROR]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
  }),

  // Fallback type when no other issue type applies.
  [XQUARE_ISSUE_TYPE.XQUARE_OTHER]: () => ({
    title: "" as string,
    description: "" as string,
  }),

  // Infrastructure or runtime resource limits, such as CPU, memory, or disk.
  [XQUARE_ISSUE_TYPE.XQUARE_RESOURCE_LIMIT]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
  }),

  // Service is reachable, but response time is slower than expected.
  [XQUARE_ISSUE_TYPE.XQUARE_SERVICE_LATENCY]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    endpoint: "" as string,
    occurredAt: new Date(),
  }),

  // Service is unavailable or unreachable.
  [XQUARE_ISSUE_TYPE.XQUARE_SERVICE_OUTAGE]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    occurredAt: new Date(),
  }),

  // Persistent volume, object storage, mount, or file access issue.
  [XQUARE_ISSUE_TYPE.XQUARE_STORAGE_ERROR]: () => ({
    title: "" as string,
    description: "" as string,
    service: [] as string[],
    occurredAt: new Date(),
  }),
} satisfies Record<XQUARE_ISSUE_TYPE, () => object>;
