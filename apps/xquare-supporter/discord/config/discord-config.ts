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

export function loadDiscordRuntimeConfig(): DiscordRuntimeConfig {
  const config = runtimeConfigSchema.parse(Bun.env);

  return {
    token: config.DISCORD_TOKEN,
  };
}

export function loadDiscordCommandDeploymentConfig(): DiscordCommandDeploymentConfig {
  const config = commandDeploymentConfigSchema.parse(Bun.env);

  return {
    token: config.DISCORD_TOKEN,
    clientId: config.DISCORD_CLIENT_ID,
    guildId: config.DISCORD_GUILD_ID,
  };
}
