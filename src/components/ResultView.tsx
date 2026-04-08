import React from "react";
import { Box, Text } from "ink";
import type { QueryResult } from "../utils/python-bridge.js";
import type { ServiceInfo } from "../utils/services.js";

interface ResultViewProps {
  service: ServiceInfo;
  query: string;
  result: QueryResult;
  scrollOffset: number;
}

export function ResultView({ service, query, result, scrollOffset }: ResultViewProps) {
  if (!result.ok) {
    return (
      <Box flexDirection="column" paddingX={1}>
        <Box marginBottom={1}>
          <Text bold color="red">✗ {service.label}</Text>
          <Text> → <Text bold>{query}</Text></Text>
        </Box>

        <Box
          flexDirection="column"
          borderStyle="round"
          borderColor="red"
          paddingX={1}
          marginBottom={1}
        >
          <Box marginBottom={1}>
            <Text bold color="red">Error:</Text>
          </Box>
          <Text color="red">{result.error || result.data}</Text>
          
          {result.errorType === "syntax" && (
            <Box marginTop={1}>
              <Text dimColor>The Python backend has a syntax error.</Text>
            </Box>
          )}
          {result.errorType === "runtime" && (
            <Box marginTop={1}>
              <Text dimColor>Try reinstalling: npm run build && npm start</Text>
            </Box>
          )}
          {result.errorType === "network" && (
            <Box marginTop={1}>
              <Text dimColor>Check your internet connection and try again.</Text>
            </Box>
          )}
        </Box>

        <Box marginTop={1} gap={2}>
          <Text dimColor>n New query</Text>
          <Text dimColor>Esc Menu</Text>
          <Text dimColor>q Quit</Text>
        </Box>
      </Box>
    );
  }

  const lines = result.data.split("\n");
  const maxVisible = 30; // Increased from 20 to 30 for better visibility
  const visibleLines = lines.slice(scrollOffset, scrollOffset + maxVisible);

  return (
    <Box flexDirection="column" paddingX={1}>
      <Box marginBottom={1}>
        <Text bold color="green">✓ {service.label}</Text>
        <Text> → <Text bold>{query}</Text></Text>
      </Box>

      <Box
        flexDirection="column"
        borderStyle="round"
        borderColor="gray"
        paddingX={1}
      >
        {visibleLines.map((line, i) => (
          <Text key={`${scrollOffset + i}`}>{line}</Text>
        ))}
        {lines.length > maxVisible && (
          <Text dimColor>
            ── Line {scrollOffset + 1}-{Math.min(scrollOffset + maxVisible, lines.length)} of {lines.length} ──
          </Text>
        )}
      </Box>

      <Box marginTop={1} gap={2}>
        <Text dimColor>↑↓ Scroll</Text>
        <Text dimColor>n New query</Text>
        <Text dimColor>Esc Menu</Text>
        <Text dimColor>q Quit</Text>
      </Box>
    </Box>
  );
}
