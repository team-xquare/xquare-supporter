import { SlashCommandBuilder } from "discord.js";
import type { DiscordCommand } from "../discord-command";

/**
 * Lightweight health-check command used to confirm that Discord interactions
 * reach this runtime and can receive replies.
 */
export const pingDiscordCommand: DiscordCommand = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong!"),

  async execute(interaction) {
    await interaction.reply("Pong!");
  },
};
