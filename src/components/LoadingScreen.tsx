import React, { useState, useEffect } from "react";
import { Box, Text } from "ink";
import Spinner from "ink-spinner";

interface LoadingScreenProps {
  onReady: () => void;
}

export function LoadingScreen({ onReady }: LoadingScreenProps) {
  const [status, setStatus] = useState("Detecting Python...");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("Ensuring astroquery-cli...");
      setTimeout(() => {
        setStatus("Ready!");
        setTimeout(onReady, 300);
      }, 500);
    }, 400);
    return () => clearTimeout(timer);
  }, [onReady]);

  return (
    <Box padding={1} flexDirection="column" gap={1}>
      <Box gap={1}>
        <Text color="cyan">
          <Spinner type="dots" />
        </Text>
        <Text>{status}</Text>
      </Box>
    </Box>
  );
}
