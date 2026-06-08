import {
  type AnyTicket,
  type TicketQueryCriteria,
  XquareIssueStatus,
  XquareIssueType,
} from "@xquare/supporter-core";
import { EmbedBuilder } from "discord.js";

export const issueTypeChoices = [
  {
    name: "인증 문제",
    value: XquareIssueType.AuthenticationFailed,
  },
  {
    name: "권한 문제",
    value: XquareIssueType.AuthorizationFailed,
  },
  {
    name: "인증서 문제",
    value: XquareIssueType.CertificateExpired,
  },
  {
    name: "설정 문제",
    value: XquareIssueType.ConfigurationError,
  },
  {
    name: "DB 문제",
    value: XquareIssueType.DatabaseError,
  },
  {
    name: "배포 실패",
    value: XquareIssueType.DeploymentFailed,
  },
  {
    name: "롤백 이슈",
    value: XquareIssueType.DeploymentRollback,
  },
  {
    name: "배포 지연",
    value: XquareIssueType.DeploymentSlow,
  },
  {
    name: "기능 개선 이슈",
    value: XquareIssueType.FeatureRequest,
  },
  {
    name: "일반 문의",
    value: XquareIssueType.GeneralInquiry,
  },
  {
    name: "네트워크 문제",
    value: XquareIssueType.NetworkError,
  },
  {
    name: "기타",
    value: XquareIssueType.Other,
  },
  {
    name: "리소스 문제",
    value: XquareIssueType.ResourceLimit,
  },
  {
    name: "성능 저하",
    value: XquareIssueType.ServiceLatency,
  },
  {
    name: "서비스 장애",
    value: XquareIssueType.ServiceOutage,
  },
  {
    name: "스토리지 문제",
    value: XquareIssueType.StorageError,
  },
] as const;

export const statusChoices = [
  {
    name: "조사 중",
    value: XquareIssueStatus.Investigating,
  },
  {
    name: "원인 식별",
    value: XquareIssueStatus.Identified,
  },
  {
    name: "모니터링",
    value: XquareIssueStatus.Monitoring,
  },
  {
    name: "해결됨",
    value: XquareIssueStatus.Resolved,
  },
  {
    name: "대기 중",
    value: XquareIssueStatus.Pending,
  },
  {
    name: "취소됨",
    value: XquareIssueStatus.Canceled,
  },
] as const;

const issueTypeLabelByValue = new Map(
  issueTypeChoices.map((choice) => [choice.value, choice.name]),
);
const statusLabelByValue = new Map(
  statusChoices.map((choice) => [choice.value, choice.name]),
);

export function formatIssueType(type: XquareIssueType): string {
  return issueTypeLabelByValue.get(type) ?? type;
}

export function formatTicketStatus(status: XquareIssueStatus): string {
  return statusLabelByValue.get(status) ?? status;
}

export function formatTicket(ticket: AnyTicket): string {
  const title = "title" in ticket.form ? ticket.form.title : ticket._id;
  const formLines = Object.entries(ticket.form).map(
    ([key, value]) => `form.${key}: ${formatTicketFormValue(value)}`,
  );

  return [
    `이슈 ID: ${ticket._id}`,
    `제목: ${title}`,
    `상태: ${formatTicketStatus(ticket.status)}`,
    `유형: ${formatIssueType(ticket.type)}`,
    `팀: ${ticket.team}`,
    `담당자: ${ticket.assignees.length > 0 ? ticket.assignees.join(", ") : "아직 없음"}`,
    `등록자: ${ticket.requesters.join(", ")}`,
    "폼:",
    ...formLines,
  ].join("\n");
}

export function createTicketEmbed(ticket: AnyTicket): EmbedBuilder {
  const title = "title" in ticket.form ? ticket.form.title : ticket._id;
  const formFields = Object.entries(ticket.form).map(([key, value]) => ({
    name: `form.${key}`,
    value: formatTicketFormValue(value),
    inline: false,
  }));

  return new EmbedBuilder()
    .setTitle(title)
    .setDescription("이슈 상세 정보입니다.")
    .setColor(resolveTicketStatusColor(ticket.status))
    .addFields(
      {
        name: "이슈 ID",
        value: ticket._id,
        inline: false,
      },
      {
        name: "상태",
        value: formatTicketStatus(ticket.status),
        inline: true,
      },
      {
        name: "유형",
        value: formatIssueType(ticket.type),
        inline: true,
      },
      {
        name: "팀",
        value: ticket.team,
        inline: true,
      },
      {
        name: "담당자",
        value:
          ticket.assignees.length > 0 ? ticket.assignees.join(", ") : "아직 없음",
        inline: true,
      },
      {
        name: "등록자",
        value: ticket.requesters.join(", "),
        inline: true,
      },
      ...formFields,
    )
    .setTimestamp(ticket.openedAt);
}

function formatTicketFormValue(value: unknown): string {
  const formattedValue = formatRawTicketFormValue(value);

  if (formattedValue.length > 1_024) {
    return `${formattedValue.slice(0, 1_021)}...`;
  }

  return formattedValue;
}

function formatRawTicketFormValue(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (typeof value === "object" && value !== null) {
    return JSON.stringify(value);
  }

  return String(value);
}

function resolveTicketStatusColor(status: XquareIssueStatus): number {
  switch (status) {
    case XquareIssueStatus.Resolved:
      return 0x2e7d32;

    case XquareIssueStatus.Canceled:
      return 0x6b7280;

    case XquareIssueStatus.Investigating:
    case XquareIssueStatus.Identified:
    case XquareIssueStatus.Monitoring:
      return 0x1565c0;

    case XquareIssueStatus.Pending:
      return 0xf59e0b;
  }
}

export function formatTicketList(tickets: readonly AnyTicket[]): string {
  if (tickets.length === 0) {
    return "조회된 이슈가 없습니다.";
  }

  return tickets
    .slice(0, 10)
    .map((ticket) => {
      const title = "title" in ticket.form ? ticket.form.title : ticket._id;
      return `${ticket._id} | ${formatTicketStatus(ticket.status)} | ${formatIssueType(ticket.type)} | ${title}`;
    })
    .join("\n");
}

export function buildTicketQueryCriteria(
  criteria: TicketQueryCriteria,
): TicketQueryCriteria | undefined {
  if (Object.keys(criteria).length === 0) {
    return undefined;
  }

  return criteria;
}

export function isXquareIssueStatus(
  value: string | null,
): value is XquareIssueStatus {
  return Object.values(XquareIssueStatus).some((status) => status === value);
}

export function isXquareIssueType(
  value: string | null | undefined,
): value is XquareIssueType {
  return Object.values(XquareIssueType).some((type) => type === value);
}
