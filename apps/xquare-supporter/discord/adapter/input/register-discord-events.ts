import {
  Events,
  MessageFlags,
  type Client,
  type InteractionReplyOptions,
} from "discord.js";
import type { DiscordCommand } from "./discord-command";

/**
 * Wires Discord client events to runtime command handlers.
 */
export function registerDiscordEvents(
  client: Client,
  commands: readonly DiscordCommand[],
): void {
  const commandByName = new Map(
    commands.map((command) => [command.data.name, command]),
  );

  client.once(Events.ClientReady, (readyClient) => {
    console.info(`Discord bot ready as ${readyClient.user.tag}`);
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) {
      return;
    }

    const command = commandByName.get(interaction.commandName);

    if (!command) {
      console.error(`Unknown Discord command: ${interaction.commandName}`);
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(
        `Discord command failed: ${interaction.commandName}`,
        error,
      );

      const response: InteractionReplyOptions = {
        content: "명령어 실행 중 오류가 발생했습니다.",
        flags: MessageFlags.Ephemeral,
      };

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
