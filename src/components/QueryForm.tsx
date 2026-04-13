import { Box, Text } from "ink";
import TextInput from "ink-text-input";
import type { ServiceInfo } from "../utils/services.js";
import {
  buildCommandArgs,
  buildCommandPreview,
  getCommandFieldsBySection,
  type CommandField,
  type CommandSchema,
} from "../utils/command-schema.js";

interface QueryFormProps {
  service: ServiceInfo;
  selectedCommand?: CommandSchema;
  focus: "command" | "fields";
  error: string | null;
  fieldValues: Record<string, string>;
  setFieldValues: (v: Record<string, string>) => void;
  activeFieldIndex: number;
}

export function QueryForm({
  service,
  selectedCommand,
  focus,
  error,
  fieldValues,
  setFieldValues,
  activeFieldIndex,
}: QueryFormProps) {
  const subcommands = service.subcommands;

  if (subcommands.length === 0) {
    return (
      <Box flexDirection="column" paddingX={1}>
        <Box marginBottom={1}>
          <Text bold color="red">✗ No subcommands available for {service.label}</Text>
        </Box>
        <Box>
          <Text dimColor>Press Esc to go back</Text>
        </Box>
      </Box>
    );
  }

  const command = selectedCommand;
  const sections = command ? getCommandFieldsBySection(command) : { primary: [], secondary: [], options: [], advanced: [] };
  const allFields = command?.fields ?? [];
  const previewArgs = command ? buildCommandArgs(service.key, command, fieldValues).args : [service.key];
  const preview = buildCommandPreview(previewArgs);

  return (
    <Box flexDirection="column" paddingX={1}>
      <Box marginBottom={1}>
        <Text bold color="green">{service.label}</Text>
        <Text dimColor> — {service.description}</Text>
      </Box>

      <Box
        flexDirection="column"
        borderStyle="round"
        borderColor={focus === "command" ? "cyan" : "gray"}
        paddingX={1}
        marginBottom={1}
      >
        {focus === "command" && (
          <Box flexDirection="column" marginBottom={1}>
            <Text bold underline>
              Select command:
            </Text>
            <Box flexDirection="column" marginTop={1}>
              {subcommands.map((cmd) => {
                const selected = cmd === command?.key;
                return (
                  <Box key={cmd}>
                    <Text color={selected ? "cyan" : undefined} bold={selected}>
                      {selected ? "  ❯ " : "    "}
                      {cmd.padEnd(14)}
                    </Text>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {focus === "fields" && command && (
          <Box flexDirection="column">
            <Box marginBottom={1}>
              <Text bold>Command: </Text>
              <Text color="cyan" bold>{command.key}</Text>
              <Text dimColor> — {command.description}</Text>
            </Box>

            {renderFieldSection("Primary input", sections.primary, allFields, activeFieldIndex, fieldValues, setFieldValues)}
            {renderFieldSection("Secondary inputs", sections.secondary, allFields, activeFieldIndex, fieldValues, setFieldValues)}
            {renderFieldSection("Options", sections.options, allFields, activeFieldIndex, fieldValues, setFieldValues)}
            {renderFieldSection("Advanced", sections.advanced, allFields, activeFieldIndex, fieldValues, setFieldValues)}

            <Box flexDirection="column" borderStyle="round" borderColor="blue" paddingX={1} marginTop={1}>
              <Text bold color="blue">Command preview</Text>
              <Text>{preview}</Text>
            </Box>
          </Box>
        )}
      </Box>

      {error && (
        <Box
          borderStyle="round"
          borderColor="red"
          paddingX={1}
          marginBottom={1}
        >
          <Text color="red" bold>✗ {error}</Text>
        </Box>
      )}

      <Box marginTop={1}>
        {focus === "command" ? (
          <Text dimColor>↑↓ Select · Enter Confirm · Esc Back</Text>
        ) : allFields.length > 1 ? (
          <Text dimColor>Tab Next · Enter Submit · Esc Back to command list</Text>
        ) : (
          <Text dimColor>Enter Submit · Esc Back to command list</Text>
        )}
      </Box>
    </Box>
  );
}

function renderFieldSection(
  title: string,
  fields: CommandField[],
  allFields: CommandField[],
  activeFieldIndex: number,
  fieldValues: Record<string, string>,
  setFieldValues: (v: Record<string, string>) => void,
) {
  if (fields.length === 0) {
    return null;
  }

  return (
    <Box flexDirection="column" borderStyle="round" borderColor="gray" paddingX={1} marginBottom={1}>
      <Text bold>{title}</Text>
      {fields.map((field) => {
        const selected = allFields[activeFieldIndex]?.key === field.key;
        const value = fieldValues[field.key] ?? field.defaultValue ?? "";

        return (
          <Box key={field.key} flexDirection="column" marginTop={1}>
            <Box>
              <Text bold={selected} color={selected ? "cyan" : undefined}>
                {selected ? "▸ " : "  "}
                {field.label}
                {field.required ? " *" : ""}
                {field.kind === "option" && field.flag ? ` (${field.flag})` : ""}
                :
              </Text>
              {selected ? (
                <TextInput
                  value={value}
                  onChange={(nextValue) => setFieldValues({ ...fieldValues, [field.key]: nextValue })}
                  placeholder={field.placeholder}
                />
              ) : (
                <Text dimColor>{value || field.placeholder}</Text>
              )}
            </Box>
            {field.help && <Text dimColor>    {field.help}</Text>}
          </Box>
        );
      })}
    </Box>
  );
}
