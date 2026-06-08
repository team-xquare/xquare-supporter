import { MongoDatabase } from "@xquare/database";
import { createDiscordClient } from "./config/create-discord-client";
import { loadDiscordRuntimeConfig } from "./config/discord-config";
import { discordCommands } from "./adapter/input/commands";
import { registerDiscordEvents } from "./adapter/input/register-discord-events";
import { createTicketRuntime } from "./application/ticket-runtime";

const config = loadDiscordRuntimeConfig();
const database = new MongoDatabase(config.database);
await database.connect();

const client = createDiscordClient();
const ticketRuntime = createTicketRuntime(database);

registerDiscordEvents(
  client,
  discordCommands,
  config.ticketCategories,
  ticketRuntime,
);

await client.login(config.token);
