import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";
import type { TicketQueryCriteria } from "@xquare/supporter-core";
import type { DiscordCommand } from "../discord-command";
import {
  buildTicketQueryCriteria,
  formatTicket,
  formatTicketList,
  isXquareIssueStatus,
  isXquareIssueType,
  issueTypeChoices,
  statusChoices,
} from "../ticket-discord-format";

export const openTicketButtonCustomId = "xquare-supporter:ticket:open";

type TicketPanelMessage = {
  embeds: EmbedBuilder[];
  components: ActionRowBuilder<ButtonBuilder>[];
};

type MessageSendableChannel = {
  id: string;
  send(message: TicketPanelMessage): Promise<unknown>;
};

function isMessageSendableChannel(
  channel: unknown,
): channel is MessageSendableChannel {
  return (
    typeof channel === "object" &&
    channel !== null &&
    "id" in channel &&
    typeof channel.id === "string" &&
    "send" in channel &&
    typeof channel.send === "function"
  );
}

function createTicketPanelMessage(): TicketPanelMessage {
  const openTicketButton = new ButtonBuilder()
    .setCustomId(openTicketButtonCustomId)
    .setLabel("이슈 등록")
    .setStyle(ButtonStyle.Primary);

  return {
    embeds: [
      new EmbedBuilder()
        .setTitle("XQUARE 이슈 등록")
        .setDescription(
          "운영 중 확인이 필요한 이슈가 있다면 아래 버튼으로 등록해주세요.",
        )
        .addFields(
          {
            name: "처리 흐름",
            value: "유형 선택 → 상세 입력 → 전용 이슈 채널 생성",
            inline: false,
          },
          {
            name: "채널 규칙",
            value: "`open-[index]-[uuid]` 형식으로 생성됩니다.",
            inline: false,
          },
        )
        .setColor(0x1565c0),
    ],
    components: [
      new ActionRowBuilder<ButtonBuilder>().addComponents(openTicketButton),
    ],
  };
}

/**
 * Operations command for supporter administrators.
 */
export const operationDiscordCommand: DiscordCommand = {
  data: new SlashCommandBuilder()
    .setName("operation")
    .setDescription("XQUARE 이슈를 관리합니다.")
    .addSubcommandGroup((group) =>
      group
        .setName("ticket")
        .setDescription("이슈를 관리합니다.")
        .addSubcommand((subcommand) =>
          subcommand
            .setName("panel")
            .setDescription("이슈 등록 패널을 게시합니다.")
            .addChannelOption((option) =>
              option
                .setName("channel")
                .setDescription("이슈 등록 패널을 게시할 채널을 입력해주세요.")
                .addChannelTypes(
                  ChannelType.GuildText,
                  ChannelType.GuildAnnouncement,
                )
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("assign")
            .setDescription("이슈 담당자를 지정합니다.")
            .addStringOption((option) =>
              option
                .setName("ticket-id")
                .setDescription("이슈 ID를 입력해주세요.")
                .setRequired(true),
            )
            .addUserOption((option) =>
              option
                .setName("assignee")
                .setDescription("담당자를 입력해주세요.")
                .setRequired(true),
            )
            .addUserOption((option) =>
              option
                .setName("assignee-2")
                .setDescription("공동 담당자를 입력해주세요.")
                .setRequired(false),
            )
            .addUserOption((option) =>
              option
                .setName("assignee-3")
                .setDescription("공동 담당자를 입력해주세요.")
                .setRequired(false),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("status")
            .setDescription("이슈 처리 상태를 변경합니다.")
            .addStringOption((option) =>
              option
                .setName("ticket-id")
                .setDescription("이슈 ID를 입력해주세요.")
                .setRequired(true),
            )
            .addStringOption((option) =>
              option
                .setName("status")
                .setDescription("변경할 상태를 입력해주세요.")
                .addChoices(...statusChoices)
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("close")
            .setDescription("해결된 이슈를 종료합니다.")
            .addStringOption((option) =>
              option
                .setName("ticket-id")
                .setDescription("이슈 ID를 입력해주세요.")
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("cancel")
            .setDescription("처리 대상이 아닌 이슈를 취소합니다.")
            .addStringOption((option) =>
              option
                .setName("ticket-id")
                .setDescription("이슈 ID를 입력해주세요.")
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("get")
            .setDescription("이슈 상세 정보를 조회합니다.")
            .addStringOption((option) =>
              option
                .setName("ticket-id")
                .setDescription("이슈 ID를 입력해주세요.")
                .setRequired(true),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("edit")
            .setDescription("이슈 정보를 수정합니다.")
            .addStringOption((option) =>
              option
                .setName("ticket-id")
                .setDescription("이슈 ID를 입력해주세요.")
                .setRequired(true),
            )
            .addStringOption((option) =>
              option
                .setName("title")
                .setDescription("변경할 제목을 입력해주세요.")
                .setRequired(false),
            )
            .addStringOption((option) =>
              option
                .setName("description")
                .setDescription("변경할 설명을 입력해주세요.")
                .setRequired(false),
            )
            .addStringOption((option) =>
              option
                .setName("team")
                .setDescription("변경할 팀 ID를 입력해주세요.")
                .setRequired(false),
            ),
        )
        .addSubcommand((subcommand) =>
          subcommand
            .setName("list")
            .setDescription("이슈 목록을 조회합니다.")
            .addStringOption((option) =>
              option
                .setName("status")
                .setDescription("조회할 상태를 입력해주세요.")
                .addChoices(...statusChoices)
                .setRequired(false),
            )
            .addStringOption((option) =>
              option
                .setName("type")
                .setDescription("조회할 유형을 입력해주세요.")
                .addChoices(...issueTypeChoices)
                .setRequired(false),
            )
            .addUserOption((option) =>
              option
                .setName("assignee")
                .setDescription("조회할 담당자를 입력해주세요.")
                .setRequired(false),
            )
            .addUserOption((option) =>
              option
                .setName("requester")
                .setDescription("조회할 등록자를 입력해주세요.")
                .setRequired(false),
            )
            .addStringOption((option) =>
              option
                .setName("team")
                .setDescription("조회할 팀 ID를 입력해주세요.")
                .setRequired(false),
            ),
        ),
    ),

  async execute(interaction, context) {
    const group = interaction.options.getSubcommandGroup();
    const subcommand = interaction.options.getSubcommand();

    if (group !== "ticket" || subcommand !== "panel") {
      await executeTicketOperation(interaction, context, subcommand);
      return;
    }

    const channel = interaction.options.getChannel("channel", true);

    if (!isMessageSendableChannel(channel)) {
      await interaction.reply({
        content: "메시지를 보낼 수 있는 채널을 선택해주세요.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    await channel.send(createTicketPanelMessage());
    await interaction.reply({
      content: `<#${channel.id}> 채널에 이슈 등록 패널을 게시했습니다.`,
      flags: MessageFlags.Ephemeral,
    });
  },
};

async function executeTicketOperation(
  interaction: Parameters<DiscordCommand["execute"]>[0],
  context: Parameters<DiscordCommand["execute"]>[1],
  subcommand: string,
): Promise<void> {
  if (subcommand === "assign") {
    const ticketId = interaction.options.getString("ticket-id", true);
    const assignee = interaction.options.getUser("assignee", true);
    const additionalAssignees = [
      interaction.options.getUser("assignee-2", false),
      interaction.options.getUser("assignee-3", false),
    ].flatMap((user) => (user ? [user.id] : []));
    const ticket = await context.ticketRuntime.assignTicket.execute({
      ticketId,
      assignees: [assignee.id, ...additionalAssignees],
    });

    await interaction.reply({
      content: formatTicket(ticket),
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (subcommand === "status") {
    const ticketId = interaction.options.getString("ticket-id", true);
    const status = interaction.options.getString("status", true);

    if (!isXquareIssueStatus(status)) {
      await interaction.reply({
        content: "선택한 상태를 확인할 수 없습니다. 다시 시도해주세요.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const ticket = await context.ticketRuntime.changeTicketStatus.execute({
      ticketId,
      status,
    });

    await interaction.reply({
      content: formatTicket(ticket),
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (subcommand === "close") {
    const ticketId = interaction.options.getString("ticket-id", true);
    const ticket = await context.ticketRuntime.closeTicket.execute({ ticketId });
    const record = interaction.guild
      ? await context.ticketChannelService.closeTicketChannel(
          interaction.guild,
          ticketId,
        )
      : null;

    await interaction.reply({
      content: `${record ? `<#${record.channelId}> 채널을 종료 처리했습니다.\n` : ""}${formatTicket(ticket)}`,
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (subcommand === "cancel") {
    const ticketId = interaction.options.getString("ticket-id", true);
    const ticket = await context.ticketRuntime.cancelTicket.execute({ ticketId });
    const record = interaction.guild
      ? await context.ticketChannelService.closeTicketChannel(
          interaction.guild,
          ticketId,
        )
      : null;

    await interaction.reply({
      content: `${record ? `<#${record.channelId}> 채널을 종료 처리했습니다.\n` : ""}${formatTicket(ticket)}`,
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (subcommand === "get") {
    const ticketId = interaction.options.getString("ticket-id", true);
    const ticket = await context.ticketRuntime.getTicket.execute({ ticketId });

    await interaction.reply({
      content: ticket ? formatTicket(ticket) : "이슈를 찾을 수 없습니다.",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (subcommand === "list") {
    const assignee = interaction.options.getUser("assignee", false);
    const requester = interaction.options.getUser("requester", false);
    const criteria: TicketQueryCriteria = {};
    const status = interaction.options.getString("status", false);
    const type = interaction.options.getString("type", false);
    const team = interaction.options.getString("team", false);

    if (status && isXquareIssueStatus(status)) {
      criteria.status = status;
    }

    if (type && isXquareIssueType(type)) {
      criteria.type = type;
    }

    if (assignee) {
      criteria.assignee = assignee.id;
    }

    if (requester) {
      criteria.requester = requester.id;
    }

    if (team) {
      criteria.team = team;
    }

    const tickets = await context.ticketRuntime.listTickets.execute(
      buildTicketQueryCriteria(criteria),
    );

    await interaction.reply({
      content: formatTicketList(tickets),
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  if (subcommand === "edit") {
    const ticketId = interaction.options.getString("ticket-id", true);
    const ticket = await context.ticketRuntime.getTicket.execute({ ticketId });

    if (!ticket) {
      await interaction.reply({
        content: "이슈를 찾을 수 없습니다.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const title = interaction.options.getString("title", false);
    const description = interaction.options.getString("description", false);
    const team = interaction.options.getString("team", false) ?? undefined;
    const command = {
      ticketId,
      form: {
        ...(title ? { title } : {}),
        ...(description ? { description } : {}),
      },
      ...(team ? { team } : {}),
    };
    const updatedTicket = await context.ticketRuntime.editTicket.execute(command);

    await interaction.reply({
      content: formatTicket(updatedTicket),
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  await interaction.reply({
    content: "지원하지 않는 명령어입니다.",
    flags: MessageFlags.Ephemeral,
  });
}
