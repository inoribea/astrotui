import { COMMAND_SERVICES } from "./command-schema.js";

export interface ServiceInfo {
  key: string;
  label: string;
  description: string;
  alias: string;
  subcommands: string[];
  queryArg: string;
}

export const SERVICES: ServiceInfo[] = COMMAND_SERVICES.map((service) => ({
  key: service.key,
  label: service.label,
  description: service.description,
  alias: service.alias,
  subcommands: service.commands.map((command) => command.key),
  queryArg: service.commands[0]?.key ?? "query",
}));

export function buildArgs(service: ServiceInfo, subcommand: string, query: string): string[] {
  return [service.key, subcommand, query];
}
