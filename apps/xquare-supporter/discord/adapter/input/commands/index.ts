import type { DiscordCommand } from "../discord-command";
import { operationDiscordCommand } from "./operation-discord-command";
import { pingDiscordCommand } from "./ping-discord-command";

/**
 * Registry of Discord slash commands exposed by the supporter runtime.
 */
export const discordCommands: readonly DiscordCommand[] = [
  operationDiscordCommand,
  pingDiscordCommand,
];
