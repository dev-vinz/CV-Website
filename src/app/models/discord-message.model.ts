export type DiscordMessage = {
  username?: string;
  embeds: {
    title?: string;
    description?: string;
    color?: number;
    timestamp?: string;
    fields?: { name: string; value: string; inline?: boolean }[];
  }[];
};
