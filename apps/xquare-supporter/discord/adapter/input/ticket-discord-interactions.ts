import {
  ActionRowBuilder,
  MessageFlags,
  ModalBuilder,
  StringSelectMenuBuilder,
  TextInputBuilder,
  TextInputStyle,
  type Interaction,
} from "discord.js";
import {
  type XquareIssueFormSchema,
  XquareIssueType,
} from "@xquare/supporter-core";
import { openTicketButtonCustomId } from "./commands/operation-discord-command";
import type { DiscordInteractionContext } from "./discord-command";
import {
  createTicketEmbed,
  formatIssueType,
  formatTicket,
  issueTypeChoices,
  isXquareIssueType,
} from "./ticket-discord-format";

const issueTypeSelectCustomId = "xquare-supporter:ticket:type";
const ticketOpenModalCustomIdPrefix = "xquare-supporter:ticket:modal:";

export async function handleTicketInteraction(
  interaction: Interaction,
  context: DiscordInteractionContext,
): Promise<boolean> {
  if (interaction.isButton()) {
    if (interaction.customId !== openTicketButtonCustomId) {
      return false;
    }

    await interaction.reply({
      content: "등록할 이슈 유형을 선택해주세요.",
      components: [
        new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(
          new StringSelectMenuBuilder()
            .setCustomId(issueTypeSelectCustomId)
            .setPlaceholder("이슈 유형")
            .addOptions(
              issueTypeChoices.map((choice) => ({
                label: choice.name,
                value: choice.value,
              })),
            ),
        ),
      ],
      flags: MessageFlags.Ephemeral,
    });
    return true;
  }

  if (interaction.isStringSelectMenu()) {
    if (interaction.customId !== issueTypeSelectCustomId) {
      return false;
    }

    const issueType = interaction.values[0];

    if (!isXquareIssueType(issueType)) {
      await interaction.reply({
        content: "선택한 유형을 확인할 수 없습니다. 다시 시도해주세요.",
        flags: MessageFlags.Ephemeral,
      });
      return true;
    }

    await interaction.showModal(createTicketOpenModal(issueType));
    return true;
  }

  if (interaction.isModalSubmit()) {
    if (!interaction.customId.startsWith(ticketOpenModalCustomIdPrefix)) {
      return false;
    }

    const issueType = interaction.customId.slice(
      ticketOpenModalCustomIdPrefix.length,
    );

    if (!isXquareIssueType(issueType)) {
      await interaction.reply({
        content: "선택한 유형을 확인할 수 없습니다. 다시 시도해주세요.",
        flags: MessageFlags.Ephemeral,
      });
      return true;
    }

    const ticket = await context.ticketRuntime.openTicket.execute({
      type: issueType,
      requesters: [interaction.user.id],
      team: interaction.fields.getTextInputValue("team"),
      form: createIssueForm(issueType, {
        title: interaction.fields.getTextInputValue("title"),
        description: interaction.fields.getTextInputValue("description"),
        service: interaction.fields.getTextInputValue("service"),
        context: interaction.fields.getTextInputValue("context"),
      }),
    });
    const guild = interaction.guild;

    if (!guild) {
      await interaction.reply({
        content: "서버 안에서만 이슈 채널을 생성할 수 있습니다.",
        flags: MessageFlags.Ephemeral,
      });
      return true;
    }

    const record = await context.ticketChannelService.openTicketChannel(
      guild,
      ticket,
      {
        content: "이슈가 등록되었습니다.",
        embeds: [createTicketEmbed(ticket).toJSON()],
      },
    );

    await interaction.reply({
      content: `이슈 채널을 생성했습니다. <#${record.channelId}>에서 후속 확인을 진행합니다.`,
      embeds: [createTicketEmbed(ticket)],
      flags: MessageFlags.Ephemeral,
    });
    return true;
  }

  return false;
}

function createTicketOpenModal(issueType: XquareIssueType): ModalBuilder {
  return new ModalBuilder()
    .setCustomId(`${ticketOpenModalCustomIdPrefix}${issueType}`)
    .setTitle(`${formatIssueType(issueType)} 이슈`)
    .addComponents(
      new ActionRowBuilder<TextInputBuilder>().addComponents(
        new TextInputBuilder()
          .setCustomId("title")
          .setLabel("이슈 제목")
          .setStyle(TextInputStyle.Short)
          .setRequired(true)
          .setMaxLength(100),
      ),
      new ActionRowBuilder<TextInputBuilder>().addComponents(
        new TextInputBuilder()
          .setCustomId("description")
          .setLabel("상세 내용")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true)
          .setMaxLength(1_000),
      ),
      new ActionRowBuilder<TextInputBuilder>().addComponents(
        new TextInputBuilder()
          .setCustomId("team")
          .setLabel("팀 이름 또는 ID")
          .setStyle(TextInputStyle.Short)
          .setRequired(true)
          .setMaxLength(100),
      ),
      new ActionRowBuilder<TextInputBuilder>().addComponents(
        new TextInputBuilder()
          .setCustomId("service")
          .setLabel("관련 서비스")
          .setPlaceholder("여러 개라면 쉼표로 구분해주세요.")
          .setStyle(TextInputStyle.Short)
          .setRequired(false)
          .setMaxLength(200),
      ),
      new ActionRowBuilder<TextInputBuilder>().addComponents(
        new TextInputBuilder()
          .setCustomId("context")
          .setLabel("추가 참고 정보")
          .setPlaceholder("에러 메시지, 배포 ID, 발생 시각 등.")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(false)
          .setMaxLength(500),
      ),
    );
}

function createIssueForm<T extends XquareIssueType>(
  issueType: T,
  input: {
    title: string;
    description: string;
    service: string;
    context: string;
  },
): XquareIssueFormSchema<T> {
  const services = parseServices(input.service);
  const occurredAt = new Date();

  switch (issueType) {
    case XquareIssueType.CertificateExpired:
    case XquareIssueType.DeploymentFailed:
    case XquareIssueType.DeploymentSlow:
    case XquareIssueType.ServiceOutage:
    case XquareIssueType.StorageError:
      return {
        title: input.title,
        description: input.description,
        service: services,
        occurredAt,
      } as XquareIssueFormSchema<T>;

    case XquareIssueType.ConfigurationError:
    case XquareIssueType.DatabaseError:
    case XquareIssueType.NetworkError:
    case XquareIssueType.ResourceLimit:
      return {
        title: input.title,
        description: input.description,
        service: services,
      } as XquareIssueFormSchema<T>;

    case XquareIssueType.DeploymentRollback:
      return {
        title: input.title,
        description: input.description,
        service: services,
        deploy: input.context || "입력 안 함",
      } as XquareIssueFormSchema<T>;

    case XquareIssueType.ServiceLatency:
      return {
        title: input.title,
        description: input.description,
        service: services,
        endpoint: input.context || "입력 안 함",
        occurredAt,
      } as XquareIssueFormSchema<T>;

    case XquareIssueType.AuthenticationFailed:
    case XquareIssueType.AuthorizationFailed:
      return {
        title: input.title,
        description: input.description,
        occurredAt,
      } as XquareIssueFormSchema<T>;

    case XquareIssueType.FeatureRequest:
    case XquareIssueType.GeneralInquiry:
    case XquareIssueType.Other:
      return {
        title: input.title,
        description: input.description,
      } as XquareIssueFormSchema<T>;
  }
}

function parseServices(value: string): string[] {
  const services = value
    .split(",")
    .map((service) => service.trim())
    .filter((service) => service.length > 0);

  if (services.length === 0) {
    return ["입력 안 함"];
  }

  return services;
}
