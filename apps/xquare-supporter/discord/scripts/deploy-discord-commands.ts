import { REST, Routes } from "discord.js";
import { discordCommands } from "../adapter/input/commands";
import { loadDiscordCommandDeploymentConfig } from "../config/discord-config";

const config = loadDiscordCommandDeploymentConfig();
const rest = new REST().setToken(config.token);
const commandPayloads = discordCommands.map((command) => command.data.toJSON());

await rest.put(
  Routes.applicationGuildCommands(config.clientId, config.guildId),
  {
    body: commandPayloads,
  },
);

console.info(`Deployed ${commandPayloads.length} Discord command(s)`);
