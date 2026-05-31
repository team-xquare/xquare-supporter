import { XQUARE_ISSUE_FORM } from "./form";

export type Ticket<T extends keyof typeof XQUARE_ISSUE_FORM> = {
  id: string;                               // Unique ticket identifier.
  type: T;                                  // Issue type that determines the form shape.
  assignees: string[];                      // Users responsible for handling the ticket.
  requesters: string[];                     // Users who requested or reported the ticket.
  form: (typeof XQUARE_ISSUE_FORM)[T];      // Issue-specific form payload.
  openedAt: Date                            // Date and time when the ticket was opened.
  closedAt: Date | null                     // Date and time when the ticket was closed, or null if open.
};
