import { z } from "zod";

const runtimeConfigSchema = z.object({
  DISCORD_TOKEN: z.string().min(1),
});

const commandDeploymentConfigSchema = runtimeConfigSchema.extend({
  DISCORD_CLIENT_ID: z.string().min(1),
  DISCORD_GUILD_ID: z.string().min(1),
});

export type DiscordRuntimeConfig = {
  token: string;
};

export type DiscordCommandDeploymentConfig = DiscordRuntimeConfig & {
  clientId: string;
  guildId: string;
};

/**
 * Loads environment required to run the Discord bot process.
 */
export function loadDiscordRuntimeConfig(): DiscordRuntimeConfig {
  const config = runtimeConfigSchema.parse(Bun.env);

  return {
    token: config.DISCORD_TOKEN,
  };
}

/**
 * Loads the additional identifiers required to publish guild slash commands.
 */
export function loadDiscordCommandDeploymentConfig(): DiscordCommandDeploymentConfig {
  const config = commandDeploymentConfigSchema.parse(Bun.env);

  return {
    token: config.DISCORD_TOKEN,
    clientId: config.DISCORD_CLIENT_ID,
    guildId: config.DISCORD_GUILD_ID,
  };
}
