import type { MongoDatabase, MongoDocument } from "@xquare/database";
import {
  type AnyTicket,
  type Ticket,
  type TicketCommandRepository,
  type TicketId,
  type TicketQueryCriteria,
  type TicketQueryRepository,
  type XquareIssueFormFactory,
  XquareIssueStatus,
  XquareIssueType,
} from "@xquare/supporter-core";

type TicketDocument = MongoDocument & {
  _id: string;
  type: XquareIssueType;
  status: XquareIssueStatus;
  assignees: string[];
  requesters: string[];
  team: string;
  form: Record<string, unknown>;
  openedAt: Date;
  closedAt: Date | null;
  updatedAt: Date;
};

/**
 * Mongo-backed ticket repository for the Discord runtime.
 */
export class MongoTicketRepository
  implements TicketCommandRepository, TicketQueryRepository
{
  constructor(private readonly database: MongoDatabase) {}

  async save<T extends keyof XquareIssueFormFactory>(
    ticket: Ticket<T>,
  ): Promise<Ticket<T>> {
    const document = serializeTicket(ticket);

    await this.database.collection<TicketDocument>("supporter_tickets").updateOne(
      {
        _id: ticket._id,
      },
      {
        $set: document,
      },
      {
        upsert: true,
      },
    );

    return ticket;
  }

  async findById(ticketId: TicketId): Promise<AnyTicket | null> {
    const document = await this.database
      .collection<TicketDocument>("supporter_tickets")
      .findOne({
        _id: ticketId,
      });

    if (!isTicketDocument(document)) {
      return null;
    }

    return deserializeTicket(document);
  }

  async findMany(criteria?: TicketQueryCriteria): Promise<AnyTicket[]> {
    const documents = await this.database
      .collection<TicketDocument>("supporter_tickets")
      .find()
      .toArray();

    return documents
      .filter(isTicketDocument)
      .map(deserializeTicket)
      .filter((ticket) => matchesCriteria(ticket, criteria));
  }
}

function serializeTicket<T extends keyof XquareIssueFormFactory>(
  ticket: Ticket<T>,
): TicketDocument {
  return {
    _id: ticket._id,
    type: ticket.type,
    status: ticket.status,
    assignees: ticket.assignees,
    requesters: ticket.requesters,
    team: ticket.team,
    form: ticket.form,
    openedAt: ticket.openedAt,
    closedAt: ticket.closedAt,
    updatedAt: new Date(),
  };
}

function deserializeTicket(document: TicketDocument): AnyTicket {
  return {
    _id: document._id,
    type: document.type,
    status: document.status,
    assignees: document.assignees,
    requesters: document.requesters,
    team: document.team,
    form: document.form,
    openedAt: document.openedAt,
    closedAt: document.closedAt,
  } as AnyTicket;
}

function matchesCriteria(
  ticket: AnyTicket,
  criteria: TicketQueryCriteria | undefined,
): boolean {
  if (!criteria) {
    return true;
  }

  if (criteria.type && ticket.type !== criteria.type) {
    return false;
  }

  if (criteria.status && ticket.status !== criteria.status) {
    return false;
  }

  if (criteria.assignee && !ticket.assignees.includes(criteria.assignee)) {
    return false;
  }

  if (criteria.requester && !ticket.requesters.includes(criteria.requester)) {
    return false;
  }

  if (criteria.team && ticket.team !== criteria.team) {
    return false;
  }

  return true;
}

function isTicketDocument(document: unknown): document is TicketDocument {
  if (typeof document !== "object" || document === null) {
    return false;
  }

  const candidate = document as Partial<TicketDocument>;
  return (
    typeof candidate._id === "string" &&
    isXquareIssueType(candidate.type) &&
    isXquareIssueStatus(candidate.status) &&
    Array.isArray(candidate.assignees) &&
    Array.isArray(candidate.requesters) &&
    typeof candidate.team === "string" &&
    typeof candidate.form === "object" &&
    candidate.form !== null &&
    candidate.openedAt instanceof Date &&
    (candidate.closedAt instanceof Date || candidate.closedAt === null)
  );
}

function isXquareIssueType(value: unknown): value is XquareIssueType {
  return Object.values(XquareIssueType).some((type) => type === value);
}

function isXquareIssueStatus(value: unknown): value is XquareIssueStatus {
  return Object.values(XquareIssueStatus).some((status) => status === value);
}
