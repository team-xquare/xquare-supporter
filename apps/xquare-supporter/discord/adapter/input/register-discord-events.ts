import {
  Events,
  MessageFlags,
  type Client,
  type Interaction,
  type InteractionReplyOptions,
  type Message,
  type PartialMessage,
} from "discord.js";
import { DiscordTicketChannelService } from "../output/discord-ticket-channel-service";
import type { TicketRuntime } from "../../application/ticket-runtime";
import type {
  DiscordCommand,
  DiscordInteractionContext,
} from "./discord-command";
import { handleTicketInteraction } from "./ticket-discord-interactions";
import type { DiscordTicketCategoryConfig } from "../../config/discord-config";

/**
 * Wires Discord client events to runtime command handlers.
 */
export function registerDiscordEvents(
  client: Client,
  commands: readonly DiscordCommand[],
  ticketCategories: DiscordTicketCategoryConfig,
  ticketRuntime: TicketRuntime,
): void {
  const commandByName = new Map(
    commands.map((command) => [command.data.name, command]),
  );
  const context: DiscordInteractionContext = {
    ticketChannelService: new DiscordTicketChannelService(
      ticketCategories,
      ticketRuntime,
    ),
    ticketRuntime,
  };

  client.once(Events.ClientReady, (readyClient) => {
    console.info(`Discord bot ready as ${readyClient.user.tag}`);
  });

  client.on(Events.MessageCreate, async (message) => {
    await saveTicketMessage(message, ticketRuntime, undefined);
  });

  client.on(Events.MessageUpdate, async (_oldMessage, newMessage) => {
    await saveTicketMessage(newMessage, ticketRuntime, new Date());
  });

  client.on(Events.MessageDelete, async (message) => {
    await markTicketMessageDeleted(message, ticketRuntime);
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    try {
      if (await handleTicketInteraction(interaction, context)) {
        return;
      }

      if (!interaction.isChatInputCommand()) {
        return;
      }

      const command = commandByName.get(interaction.commandName);

      if (!command) {
        console.error(`Unknown Discord command: ${interaction.commandName}`);
        return;
      }

      await command.execute(interaction, context);
    } catch (error) {
      const interactionName = getInteractionName(interaction);
      console.error(`Discord interaction failed: ${interactionName}`, error);

      const response: InteractionReplyOptions = {
        content: "이슈 처리를 완료하지 못했습니다. 잠시 후 다시 시도해주세요.",
        flags: MessageFlags.Ephemeral,
      };

      if (!interaction.isRepliable()) {
        return;
      }

      // Discord interactions can be acknowledged only once. Follow up when a
      // command already replied or deferred before throwing.
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(response);
        return;
      }

      await interaction.reply(response);
    }
  });
}

async function saveTicketMessage(
  message: Message | PartialMessage,
  ticketRuntime: TicketRuntime,
  editedAt: Date | undefined,
): Promise<void> {
  if (!message.inGuild()) {
    return;
  }

  const record = await ticketRuntime.findByChannelId(message.channelId);

  if (!record) {
    return;
  }

  await ticketRuntime.saveMessage({
    ticketId: record.ticketId,
    channelId: message.channelId,
    messageId: message.id,
    authorId: message.author?.id ?? "unknown",
    authorTag: message.author?.tag ?? "unknown",
    content: message.content ?? "",
    attachmentUrls: [...message.attachments.values()].map(
      (attachment) => attachment.url,
    ),
    embedCount: message.embeds.length,
    createdAt: message.createdAt ?? new Date(),
    ...(editedAt ? { editedAt } : {}),
  });
}

async function markTicketMessageDeleted(
  message: Message | PartialMessage,
  ticketRuntime: TicketRuntime,
): Promise<void> {
  if (!message.inGuild()) {
    return;
  }

  const record = await ticketRuntime.findByChannelId(message.channelId);

  if (!record) {
    return;
  }

  await ticketRuntime.markMessageDeleted({
    ticketId: record.ticketId,
    channelId: message.channelId,
    messageId: message.id,
    deletedAt: new Date(),
  });
}

function getInteractionName(interaction: Interaction): string {
  if (interaction.isChatInputCommand()) {
    return interaction.commandName;
  }

  if (
    interaction.isButton() ||
    interaction.isStringSelectMenu() ||
    interaction.isModalSubmit()
  ) {
    return interaction.customId;
  }

  return interaction.id;
}
