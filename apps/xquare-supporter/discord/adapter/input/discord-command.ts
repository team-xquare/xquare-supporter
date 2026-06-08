import type {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
} from "discord.js";

/**
 * Runtime-local contract for slash commands handled by the Discord adapter.
 */
export type DiscordCommand = {
  data: SlashCommandBuilder;
  execute(interaction: ChatInputCommandInteraction): Promise<void>;
};
