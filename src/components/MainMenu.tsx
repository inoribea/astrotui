import React from "react";
import { Box, Text } from "ink";
import type { ServiceInfo } from "../utils/services.js";

interface MainMenuProps {
  services: ServiceInfo[];
  cursor: number;
}

export function MainMenu({ services, cursor }: MainMenuProps) {
  return (
    <Box flexDirection="column">
      <Text bold underline>
        Select a data service:
      </Text>
      <Box flexDirection="column" marginTop={1}>
        {services.map((svc, i) => {
          const selected = i === cursor;
          return (
            <Box key={svc.key}>
              <Text color={selected ? "cyan" : undefined} bold={selected}>
                {selected ? " ❯ " : "   "}
                {svc.label.padEnd(14)}
              </Text>
              <Text dimColor>{svc.description}</Text>
            </Box>
          );
        })}
      </Box>
      <Box marginTop={1}>
        <Text dimColor>↑↓ Navigate · Enter Select · q Quit</Text>
      </Box>
    </Box>
  );
}
