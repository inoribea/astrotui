import { getCommandSchema, type CommandField } from "./command-schema.js";

export interface ParamConfig {
  name: string;
  label: string;
  placeholder: string;
  required: boolean;
  default?: string;
  help?: string;
}

export function getSubcommandParams(service: string, subcommand: string): ParamConfig[] {
  const command = getCommandSchema(service, subcommand);

  if (!command) {
    return [];
  }

  return command.fields.map(mapFieldToParam);
}

export function hasMultipleParams(service: string, subcommand: string): boolean {
  return getSubcommandParams(service, subcommand).length > 1;
}

function mapFieldToParam(field: CommandField): ParamConfig {
  return {
    name: field.key,
    label: field.label,
    placeholder: field.placeholder,
    required: field.required,
    default: field.defaultValue,
    help: field.help,
  };
}
