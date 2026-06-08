import { createDiscordClient } from "./config/create-discord-client";
import { loadDiscordRuntimeConfig } from "./config/discord-config";
import { discordCommands } from "./adapter/input/commands";
import { registerDiscordEvents } from "./adapter/input/register-discord-events";

const config = loadDiscordRuntimeConfig();
const client = createDiscordClient();

registerDiscordEvents(client, discordCommands);

await client.login(config.token);
