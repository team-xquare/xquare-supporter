import { Client, GatewayIntentBits } from "discord.js";

/**
 * Creates the Discord SDK client with the minimal intents required by slash
 * command interactions.
 */
export function createDiscordClient(): Client {
  return new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });
}
