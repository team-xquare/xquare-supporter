import { SlashCommandBuilder } from "discord.js";
import type { DiscordCommand } from "../discord-command";

export const pingDiscordCommand: DiscordCommand = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong!"),

  async execute(interaction) {
    await interaction.reply("Pong!");
  },
};
