import React, { useState } from "react";
import { Box, Text } from "ink";
import TextInput from "ink-text-input";
import type { ServiceInfo } from "../utils/services.js";
import { getSubcommandParams, type ParamConfig } from "../utils/params.js";

interface QueryFormProps {
  service: ServiceInfo;
  subcommandCursor: number;
  queryText: string;
  setQueryText: (v: string) => void;
  focus: "subcommand" | "query";
  error: string | null;
  paramValues: Record<string, string>;
  setParamValues: (v: Record<string, string>) => void;
  paramCursor: number;
  setParamCursor: (v: number) => void;
}

export function QueryForm({
  service,
  subcommandCursor,
  queryText,
  setQueryText,
  focus,
  error,
  paramValues,
  setParamValues,
  paramCursor,
  setParamCursor,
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

  const selectedSubcommand = subcommands[subcommandCursor];
  const params = getSubcommandParams(service.key, selectedSubcommand);

  return (
    <Box flexDirection="column" paddingX={1}>
      <Box marginBottom={1}>
        <Text bold color="green">{service.label}</Text>
        <Text dimColor> — {service.description}</Text>
      </Box>

      <Box
        flexDirection="column"
        borderStyle="round"
        borderColor={focus === "subcommand" ? "cyan" : "gray"}
        paddingX={1}
        marginBottom={1}
      >
        {focus === "subcommand" && (
          <Box flexDirection="column" marginBottom={1}>
            <Text bold underline>
              Select subcommand:
            </Text>
            <Box flexDirection="column" marginTop={1}>
              {subcommands.map((cmd, i) => {
                const selected = i === subcommandCursor;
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

        {focus === "query" && (
          <Box flexDirection="column">
            <Box marginBottom={1}>
              <Text bold>Subcommand: </Text>
              <Text color="cyan" bold>{selectedSubcommand}</Text>
            </Box>

            {params.length === 0 ? (
              <Box flexDirection="column">
                <Box>
                  <Text bold>Query: </Text>
                  <TextInput
                    value={queryText}
                    onChange={setQueryText}
                    placeholder="M31, NGC 224, Andromeda Galaxy"
                  />
                </Box>
                <Box marginTop={1}>
                  <Text dimColor>
                    {"  "}Example: M31, NGC 224, Andromeda Galaxy
                  </Text>
                </Box>
              </Box>
            ) : (
              <Box flexDirection="column">
                {params.map((param, i) => {
                  const selected = i === paramCursor;
                  const value = paramValues[param.name] || param.default || "";
                  
                  return (
                    <Box key={param.name} flexDirection="column" marginBottom={1}>
                      <Box>
                        <Text bold={selected} color={selected ? "cyan" : undefined}>
                          {selected ? "▸ " : "  "}
                          {param.label}:
                        </Text>
                        {selected ? (
                          <TextInput
                            value={value}
                            onChange={(v) => setParamValues({ ...paramValues, [param.name]: v })}
                            placeholder={param.placeholder}
                          />
                        ) : (
                          <Text dimColor>{value || param.placeholder}</Text>
                        )}
                      </Box>
                      {param.help && (
                        <Text dimColor>    {param.help}</Text>
                      )}
                    </Box>
                  );
                })}
              </Box>
            )}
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
        {focus === "subcommand" ? (
          <Text dimColor>↑↓ Select · Enter Confirm · Esc Back</Text>
        ) : params.length > 1 ? (
          <Text dimColor>Tab Next · Enter Submit · Esc Back to subcommand</Text>
        ) : (
          <Text dimColor>Enter Submit · Esc Back to subcommand</Text>
        )}
      </Box>
    </Box>
  );
}

// Contextual help for each subcommand
const SUBCOMMAND_HELP: Record<string, string> = {
  object: "Query by name/ID",
  "find-catalogs": "Search catalogs",
  search: "Search query",
  bibcode: "Bibliographic code",
  region: "Region search",
};
