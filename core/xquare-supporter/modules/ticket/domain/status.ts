/**
 * Lifecycle state for a support ticket.
 *
 * Values intentionally keep the XQUARE-prefixed wire format used by stored
 * tickets and external integrations.
 */
export enum XquareIssueStatus {
  Investigating = "XQUARE_ISSUE_INVESTIGATING",
  Identified = "XQUARE_ISSUE_IDENTIFIED",
  Monitoring = "XQUARE_ISSUE_MONITORING",
  Resolved = "XQUARE_ISSUE_RESOLVED",
  Pending = "XQUARE_ISSUE_PENDING",
  Canceled = "XQUARE_ISSUE_CANCELED",
}
