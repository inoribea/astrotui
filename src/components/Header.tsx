import React from "react";
import { Box, Text } from "ink";

export function Header() {
  return (
    <Box flexDirection="column" marginBottom={1}>
      <Box>
        <Text color="cyan" bold>
          {" ★ "}
        </Text>
        <Text color="cyan" bold>
          AstroTUI
        </Text>
        <Text dimColor>
          {" "}
          — Query astronomical databases from your terminal
        </Text>
      </Box>
      <Text dimColor>
        {"  "}17 data sources · Interactive · Powered by astroquery
      </Text>
    </Box>
  );
}
