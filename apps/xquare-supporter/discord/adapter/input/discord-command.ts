import type {
  RESTPostAPIChatInputApplicationCommandsJSONBody,
  ChatInputCommandInteraction,
} from "discord.js";
import type { DiscordTicketChannelService } from "../output/discord-ticket-channel-service";
import type { TicketRuntime } from "../../application/ticket-runtime";

/**
 * Runtime-local contract for slash commands handled by the Discord adapter.
 */
export type DiscordCommandData = {
  readonly name: string;
  toJSON(): RESTPostAPIChatInputApplicationCommandsJSONBody;
};

export type DiscordCommand = {
  data: DiscordCommandData;
  execute(
    interaction: ChatInputCommandInteraction,
    context: DiscordInteractionContext,
  ): Promise<void>;
};

export type DiscordInteractionContext = {
  ticketChannelService: DiscordTicketChannelService;
  ticketRuntime: TicketRuntime;
};
