/**
 * Supported XQUARE support issue categories.
 *
 * The string values are domain identifiers and may be stored externally. Rename
 * only TypeScript symbols unless a data migration is planned.
 */
export enum XquareIssueType {
  /** Login, token, session, or identity verification failed. */
  AuthenticationFailed = "XQUARE_AUTHENTICATION_FAILED",

  /** Permission, role, policy, or access control issue after authentication. */
  AuthorizationFailed = "XQUARE_AUTHORIZATION_FAILED",

  /** TLS/SSL certificate expired, invalid, misconfigured, or near expiration. */
  CertificateExpired = "XQUARE_CERTIFICATE_EXPIRED",

  /** Invalid, missing, or incorrect configuration. */
  ConfigurationError = "XQUARE_CONFIGURATION_ERROR",

  /** Database connection, query, migration, or data consistency issue. */
  DatabaseError = "XQUARE_DATABASE_ERROR",

  /** Deployment failed before completion, including build, release, or pipeline errors. */
  DeploymentFailed = "XQUARE_DEPLOYMENT_FAILED",

  /** Rollback is required, failed, or caused an issue. */
  DeploymentRollback = "XQUARE_DEPLOYMENT_ROLLBACK",

  /** Deployment completed or is running, but takes unusually long. */
  DeploymentSlow = "XQUARE_DEPLOYMENT_SLOW",

  /** Request for a new feature or product improvement. */
  FeatureRequest = "XQUARE_FEATURE_REQUEST",

  /** General question that does not indicate a technical incident. */
  GeneralInquiry = "XQUARE_GENERAL_INQUIRY",

  /** DNS, routing, firewall, connectivity, or external network issue. */
  NetworkError = "XQUARE_NETWORK_ERROR",

  /** Fallback type when no other issue type applies. */
  Other = "XQUARE_OTHER",

  /** Infrastructure or runtime resource limits, such as CPU, memory, or disk. */
  ResourceLimit = "XQUARE_RESOURCE_LIMIT",

  /** Service is reachable, but response time is slower than expected. */
  ServiceLatency = "XQUARE_SERVICE_LATENCY",

  /** Service is unavailable or unreachable. */
  ServiceOutage = "XQUARE_SERVICE_OUTAGE",

  /** Persistent volume, object storage, mount, or file access issue. */
  StorageError = "XQUARE_STORAGE_ERROR",
}
