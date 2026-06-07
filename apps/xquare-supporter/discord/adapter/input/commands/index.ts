import type { DiscordCommand } from "../discord-command";
import { pingDiscordCommand } from "./ping-discord-command";

export const discordCommands: readonly DiscordCommand[] = [
  pingDiscordCommand,
];
