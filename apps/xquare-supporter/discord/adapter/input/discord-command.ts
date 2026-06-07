import type {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
} from "discord.js";

export type DiscordCommand = {
  data: SlashCommandBuilder;
  execute(interaction: ChatInputCommandInteraction): Promise<void>;
};
