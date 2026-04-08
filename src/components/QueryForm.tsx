import React from "react";
import { Box, Text } from "ink";
import TextInput from "ink-text-input";
import type { ServiceInfo } from "../utils/services.js";

interface QueryFormProps {
  service: ServiceInfo;
  subcommand: string;
  setSubcommand: (v: string) => void;
  queryText: string;
  setQueryText: (v: string) => void;
  focus: "subcommand" | "query";
  error: string | null;
}

export function QueryForm({
  service,
  subcommand,
  setSubcommand,
  queryText,
  setQueryText,
  focus,
  error,
}: QueryFormProps) {
  return (
    <Box flexDirection="column">
      <Box marginBottom={1}>
        <Text bold color="green">{service.label}</Text>
        <Text> — {service.description}</Text>
      </Box>

      <Box flexDirection="column" gap={1}>
        <Box>
          <Box width={16}>
            <Text dimColor>Available: {service.subcommands.join(" / ")}</Text>
          </Box>
        </Box>

        <Box>
          <Box width={16}>
            <Text bold={focus === "subcommand"} color={focus === "subcommand" ? "cyan" : undefined}>
              {focus === "subcommand" ? "▸ " : "  "}Subcommand:
            </Text>
          </Box>
          {focus === "subcommand" ? (
            <TextInput value={subcommand} onChange={setSubcommand} />
          ) : (
            <Text>{subcommand}</Text>
          )}
        </Box>

        <Box>
          <Box width={16}>
            <Text bold={focus === "query"} color={focus === "query" ? "cyan" : undefined}>
              {focus === "query" ? "▸ " : "  "}Query:
            </Text>
          </Box>
          {focus === "query" ? (
            <TextInput value={queryText} onChange={setQueryText} placeholder='e.g. "M31"' />
          ) : (
            <Text dimColor>{queryText || 'e.g. "M31"'}</Text>
          )}
        </Box>
      </Box>

      {error && (
        <Box marginTop={1}>
          <Text color="red">{error}</Text>
        </Box>
      )}

      <Box marginTop={1}>
        <Text dimColor>Tab Switch · Enter Submit · Esc Back</Text>
      </Box>
    </Box>
  );
}
