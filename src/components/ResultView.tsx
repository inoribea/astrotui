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
  const lines = result.data.split("\n");
  const maxVisible = 20;
  const visibleLines = lines.slice(scrollOffset, scrollOffset + maxVisible);

  return (
    <Box flexDirection="column">
      <Box marginBottom={1}>
        <Text bold color={result.ok ? "green" : "red"}>
          {result.ok ? "✓" : "✗"} {service.label}
        </Text>
        <Text> → <Text bold>{query}</Text></Text>
      </Box>

      <Box flexDirection="column" borderStyle="round" borderColor="gray" paddingX={1}>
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
