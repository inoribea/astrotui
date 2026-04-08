import React, { useState, useCallback } from "react";
import { Box, Text, useApp, useInput } from "ink";
import { loadConfig, ensureEnvironment } from "../utils/python-bridge.js";
import { SERVICES } from "../utils/services.js";
import { Header } from "./Header.js";
import { MainMenu } from "./MainMenu.js";
import { QueryForm } from "./QueryForm.js";
import { ResultView } from "./ResultView.js";
import { LoadingScreen } from "./LoadingScreen.js";
import type { ServiceInfo } from "../utils/services.js";
import type { QueryResult } from "../utils/python-bridge.js";

type Screen =
  | { id: "boot" }
  | { id: "menu" }
  | { id: "query"; service: ServiceInfo }
  | { id: "loading"; service: ServiceInfo; query: string }
  | { id: "result"; service: ServiceInfo; query: string; result: QueryResult };

export function App() {
  const { exit } = useApp();
  const [screen, setScreen] = useState<Screen>({ id: "boot" });
  const [bootError, setBootError] = useState<string | null>(null);

  const [menuCursor, setMenuCursor] = useState(0);
  const [queryText, setQueryText] = useState("");
  const [queryFocus, setQueryFocus] = useState<"subcommand" | "query">("subcommand");
  const [subcommand, setSubcommand] = useState("");
  const [scrollOffset, setScrollOffset] = useState(0);
  const [queryError, setQueryError] = useState<string | null>(null);

  useInput((input, key) => {
    if (key.ctrl && input === "c") {
      exit();
      return;
    }

    switch (screen.id) {
      case "menu":
        handleMenuInput(input, key);
        break;
      case "query":
        handleQueryInput(input, key);
        break;
      case "result":
        handleResultInput(input, key);
        break;
    }
  });

  function handleMenuInput(input: string, key: { upArrow?: boolean; downArrow?: boolean; return?: boolean }) {
    if (key.upArrow) {
      setMenuCursor((c) => Math.max(0, c - 1));
    } else if (key.downArrow) {
      setMenuCursor((c) => Math.min(SERVICES.length - 1, c + 1));
    } else if (key.return) {
      const svc = SERVICES[menuCursor];
      setSubcommand(svc.subcommands[0] || "object");
      setQueryText("");
      setQueryFocus("subcommand");
      setQueryError(null);
      setScreen({ id: "query", service: svc });
    } else if (input === "q") {
      exit();
    }
  }

  function handleQueryInput(input: string, key: { tab?: boolean; escape?: boolean; return?: boolean }) {
    if (key.tab) {
      setQueryFocus((f) => (f === "subcommand" ? "query" : "subcommand"));
    } else if (key.escape) {
      setScreen({ id: "menu" });
    } else if (key.return) {
      if (!queryText.trim()) {
        setQueryError("Please enter a query");
        return;
      }
      setQueryError(null);
      const svc = (screen as { service: ServiceInfo }).service;
      setScreen({ id: "loading", service: svc, query: queryText.trim() });
      import("../utils/python-bridge.js").then(({ runQuery }) => {
        const args = [svc.key, subcommand.trim(), queryText.trim()];
        const result = runQuery(args);
        setScrollOffset(0);
        setScreen({ id: "result", service: svc, query: queryText.trim(), result });
      });
    }
  }

  function handleResultInput(input: string, key: { upArrow?: boolean; downArrow?: boolean; escape?: boolean }) {
    const resultScreen = screen as { result: QueryResult; service: ServiceInfo };
    const lineCount = resultScreen.result.data.split("\n").length;

    if (key.upArrow) {
      setScrollOffset((o) => Math.max(0, o - 1));
    } else if (key.downArrow) {
      setScrollOffset((o) => Math.min(o + 1, Math.max(0, lineCount - 20)));
    } else if (key.escape) {
      setScreen({ id: "menu" });
    } else if (input === "n") {
      const svc = resultScreen.service;
      setQueryText("");
      setQueryFocus("subcommand");
      setQueryError(null);
      setScreen({ id: "query", service: svc });
    } else if (input === "q") {
      exit();
    }
  }

  const handleBoot = useCallback(() => {
    try {
      loadConfig();
      ensureEnvironment();
      setScreen({ id: "menu" });
    } catch (err) {
      setBootError(err instanceof Error ? err.message : String(err));
    }
  }, []);

  if (bootError) {
    return (
      <Box flexDirection="column" padding={1}>
        <Text color="red" bold>✗ Environment Error</Text>
        <Text color="red">{bootError}</Text>
        <Text dimColor>Press Ctrl+C to exit.</Text>
      </Box>
    );
  }

  if (screen.id === "boot") {
    return <LoadingScreen onReady={handleBoot} />;
  }

  return (
    <Box flexDirection="column" padding={1}>
      <Header />
      {screen.id === "menu" && (
        <MainMenu services={SERVICES} cursor={menuCursor} />
      )}
      {screen.id === "query" && (
        <QueryForm
          service={screen.service}
          subcommand={subcommand}
          setSubcommand={setSubcommand}
          queryText={queryText}
          setQueryText={setQueryText}
          focus={queryFocus}
          error={queryError}
        />
      )}
      {screen.id === "loading" && (
        <Box paddingY={1}>
          <Text color="cyan">⏳ Querying {screen.service.label}...</Text>
        </Box>
      )}
      {screen.id === "result" && (
        <ResultView
          service={screen.service}
          query={screen.query}
          result={screen.result}
          scrollOffset={scrollOffset}
        />
      )}
    </Box>
  );
}
