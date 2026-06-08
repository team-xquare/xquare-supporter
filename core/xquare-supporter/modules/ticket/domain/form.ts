import type { XquareIssueType } from "./type";

/**
 * Maps each issue type to the exact form payload required to open that ticket.
 */
export type XquareIssueFormFactory = {
  /** Login, token, session, or identity verification failed. */
  [XquareIssueType.AuthenticationFailed]: () => {
    title: string;
    description: string;
    occurredAt: Date;
  };

  /** Permission, role, policy, or access control issue after authentication. */
  [XquareIssueType.AuthorizationFailed]: () => {
    title: string;
    description: string;
    occurredAt: Date;
  };

  /** TLS/SSL certificate expired, invalid, misconfigured, or near expiration. */
  [XquareIssueType.CertificateExpired]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  /** Invalid, missing, or incorrect configuration. */
  [XquareIssueType.ConfigurationError]: () => {
    title: string;
    description: string;
    service: string[];
  };

  /** Database connection, query, migration, or data consistency issue. */
  [XquareIssueType.DatabaseError]: () => {
    title: string;
    description: string;
    service: string[];
  };

  /** Deployment failed before completion, including build, release, or pipeline errors. */
  [XquareIssueType.DeploymentFailed]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  /** Rollback is required, failed, or caused an issue. */
  [XquareIssueType.DeploymentRollback]: () => {
    title: string;
    description: string;
    service: string[];
    deploy: string;
  };

  /** Deployment completed or is running, but takes unusually long. */
  [XquareIssueType.DeploymentSlow]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  /** Request for a new feature or product improvement. */
  [XquareIssueType.FeatureRequest]: () => {
    title: string;
    description: string;
  };

  /** General question that does not indicate a technical incident. */
  [XquareIssueType.GeneralInquiry]: () => {
    title: string;
    description: string;
  };

  /** DNS, routing, firewall, connectivity, or external network issue. */
  [XquareIssueType.NetworkError]: () => {
    title: string;
    description: string;
    service: string[];
  };

  /** Fallback type when no other issue type applies. */
  [XquareIssueType.Other]: () => {
    title: string;
    description: string;
  };

  /** Infrastructure or runtime resource limits, such as CPU, memory, or disk. */
  [XquareIssueType.ResourceLimit]: () => {
    title: string;
    description: string;
    service: string[];
  };

  /** Service is reachable, but response time is slower than expected. */
  [XquareIssueType.ServiceLatency]: () => {
    title: string;
    description: string;
    service: string[];
    endpoint: string;
    occurredAt: Date;
  };

  /** Service is unavailable or unreachable. */
  [XquareIssueType.ServiceOutage]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };

  /** Persistent volume, object storage, mount, or file access issue. */
  [XquareIssueType.StorageError]: () => {
    title: string;
    description: string;
    service: string[];
    occurredAt: Date;
  };
};

/**
 * Resolves the form payload type for one issue type.
 */
export type XquareIssueFormSchema<T extends keyof XquareIssueFormFactory> =
  ReturnType<XquareIssueFormFactory[T]>;
