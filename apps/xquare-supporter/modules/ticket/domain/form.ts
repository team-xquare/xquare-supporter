import { XQUARE_ISSUE_TYPE } from "./type";

export type XQUARE_ISSUE_FORM_FACTORY = {
  // Login, token, session, or identity verification failed.
  [XQUARE_ISSUE_TYPE.XQUARE_AUTHENTICATION_FAILED]: () => {
    title: string;
    description: string;
    account: string;
    occurredAt: Date;
  };

  // Permission, role, policy, or access control issue after authentication.
  [XQUARE_ISSUE_TYPE.XQUARE_AUTHORIZATION_FAILED]: () => {
    title: string;
    description: string;
    account: string;
    occurredAt: Date;
  };

  // TLS/SSL certificate expired, invalid, misconfigured, or near expiration.
  [XQUARE_ISSUE_TYPE.XQUARE_CERTIFICATE_EXPIRED]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  // Invalid, missing, or incorrect configuration.
  [XQUARE_ISSUE_TYPE.XQUARE_CONFIGURATION_ERROR]: () => {
    title: string;
    description: string;
    service: string[];
  };

  // Database connection, query, migration, or data consistency issue.
  [XQUARE_ISSUE_TYPE.XQUARE_DATABASE_ERROR]: () => {
    title: string;
    description: string;
    service: string[];
  };

  // Deployment failed before completion, including build, release, or pipeline errors.
  [XQUARE_ISSUE_TYPE.XQUARE_DEPLOYMENT_FAILED]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  // Rollback is required, failed, or caused an issue.
  [XQUARE_ISSUE_TYPE.XQUARE_DEPLOYMENT_ROLLBACK]: () => {
    title: string;
    description: string;
    service: string[];
    deploy: string;
  };

  // Deployment completed or is running, but takes unusually long.
  [XQUARE_ISSUE_TYPE.XQUARE_DEPLOYMENT_SLOW]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  // Request for a new feature or product improvement.
  [XQUARE_ISSUE_TYPE.XQUARE_FEATURE_REQUEST]: () => {
    title: string;
    description: string;
  };

  // General question that does not indicate a technical incident.
  [XQUARE_ISSUE_TYPE.XQUARE_GENERAL_INQUIRY]: () => {
    title: string;
    description: string;
  };

  // DNS, routing, firewall, connectivity, or external network issue.
  [XQUARE_ISSUE_TYPE.XQUARE_NETWORK_ERROR]: () => {
    title: string;
    description: string;
    service: string[];
  };

  // Fallback type when no other issue type applies.
  [XQUARE_ISSUE_TYPE.XQUARE_OTHER]: () => {
    title: string;
    description: string;
  };

  // Infrastructure or runtime resource limits, such as CPU, memory, or disk.
  [XQUARE_ISSUE_TYPE.XQUARE_RESOURCE_LIMIT]: () => {
    title: string;
    description: string;
    service: string[];
  };

  // Service is reachable, but response time is slower than expected.
  [XQUARE_ISSUE_TYPE.XQUARE_SERVICE_LATENCY]: () => {
    title: string;
    description: string;
    service: string[];
    endpoint: string;
    occurredAt: Date;
  };

  // Service is unavailable or unreachable.
  [XQUARE_ISSUE_TYPE.XQUARE_SERVICE_OUTAGE]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  // Persistent volume, object storage, mount, or file access issue.
  [XQUARE_ISSUE_TYPE.XQUARE_STORAGE_ERROR]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };
};

export type XQUARE_ISSUE_FORM_SCHEMA<T extends keyof XQUARE_ISSUE_FORM_FACTORY> =
  ReturnType<XQUARE_ISSUE_FORM_FACTORY[T]>;
