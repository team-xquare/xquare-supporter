export enum XQUARE_ISSUE_TYPE {
  // Login, token, session, or identity verification failed.
  XQUARE_AUTHENTICATION_FAILED = "XQUARE_AUTHENTICATION_FAILED",

  // Permission, role, policy, or access control issue after authentication.
  XQUARE_AUTHORIZATION_FAILED = "XQUARE_AUTHORIZATION_FAILED",

  // TLS/SSL certificate expired, invalid, misconfigured, or near expiration.
  XQUARE_CERTIFICATE_EXPIRED = "XQUARE_CERTIFICATE_EXPIRED",

  // Invalid, missing, or incorrect configuration.
  XQUARE_CONFIGURATION_ERROR = "XQUARE_CONFIGURATION_ERROR",

  // Database connection, query, migration, or data consistency issue.
  XQUARE_DATABASE_ERROR = "XQUARE_DATABASE_ERROR",

  // Deployment failed before completion, including build, release, or pipeline errors.
  XQUARE_DEPLOYMENT_FAILED = "XQUARE_DEPLOYMENT_FAILED",

  // Rollback is required, failed, or caused an issue.
  XQUARE_DEPLOYMENT_ROLLBACK = "XQUARE_DEPLOYMENT_ROLLBACK",

  // Deployment completed or is running, but takes unusually long.
  XQUARE_DEPLOYMENT_SLOW = "XQUARE_DEPLOYMENT_SLOW",

  // Request for a new feature or product improvement.
  XQUARE_FEATURE_REQUEST = "XQUARE_FEATURE_REQUEST",

  // General question that does not indicate a technical incident.
  XQUARE_GENERAL_INQUIRY = "XQUARE_GENERAL_INQUIRY",

  // DNS, routing, firewall, connectivity, or external network issue.
  XQUARE_NETWORK_ERROR = "XQUARE_NETWORK_ERROR",

  // Fallback type when no other issue type applies.
  XQUARE_OTHER = "XQUARE_OTHER",

  // Infrastructure or runtime resource limits, such as CPU, memory, or disk.
  XQUARE_RESOURCE_LIMIT = "XQUARE_RESOURCE_LIMIT",

  // Service is reachable, but response time is slower than expected.
  XQUARE_SERVICE_LATENCY = "XQUARE_SERVICE_LATENCY",

  // Service is unavailable or unreachable.
  XQUARE_SERVICE_OUTAGE = "XQUARE_SERVICE_OUTAGE",

  // Persistent volume, object storage, mount, or file access issue.
  XQUARE_STORAGE_ERROR = "XQUARE_STORAGE_ERROR",
}
