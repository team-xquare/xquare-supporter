import { z } from "zod";

const runtimeConfigSchema = z.object({
  DISCORD_TOKEN: z.string().min(1),
  DISCORD_OPEN_TICKET_CATEGORY_ID: z.string().min(1),
  DISCORD_CLOSED_TICKET_CATEGORY_ID: z.string().min(1),
  MONGODB_URI: z.string().min(1),
  MONGODB_DATABASE_NAME: z.string().min(1),
});

const commandDeploymentConfigSchema = z.object({
  DISCORD_TOKEN: z.string().min(1),
  DISCORD_CLIENT_ID: z.string().min(1),
  DISCORD_GUILD_ID: z.string().min(1),
});

export type DiscordRuntimeConfig = {
  token: string;
  ticketCategories: DiscordTicketCategoryConfig;
  database: {
    uri: string;
    databaseName: string;
  };
};

export type DiscordTicketCategoryConfig = {
  openCategoryId: string;
  closedCategoryId: string;
};

export type DiscordCommandDeploymentConfig = {
  token: string;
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
    ticketCategories: {
      openCategoryId: config.DISCORD_OPEN_TICKET_CATEGORY_ID,
      closedCategoryId: config.DISCORD_CLOSED_TICKET_CATEGORY_ID,
    },
    database: {
      uri: config.MONGODB_URI,
      databaseName: config.MONGODB_DATABASE_NAME,
    },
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
