import { useState, useCallback } from "react";
import { Box, Text, useApp, useInput } from "ink";
import { loadConfig, ensureEnvironment } from "../utils/python-bridge.js";
import { SERVICES } from "../utils/services.js";
import {
  buildCommandArgs,
  buildCommandPreview,
  createInitialFieldValues,
  getCommandSchema,
} from "../utils/command-schema.js";
import { formatResultSections } from "../utils/result-format.js";
import { Header } from "./Header.js";
import { MainMenu } from "./MainMenu.js";
import { QueryForm } from "./QueryForm.js";
import { ResultView } from "./ResultView.js";
import { LoadingScreen } from "./LoadingScreen.js";
import type { ServiceInfo } from "../utils/services.js";
import type { QueryResult } from "../utils/python-bridge.js";
import type { CommandSchema } from "../utils/command-schema.js";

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
  const [queryFocus, setQueryFocus] = useState<"command" | "fields">("command");
  const [selectedCommandKey, setSelectedCommandKey] = useState<string>("");
  const [activeFieldIndex, setActiveFieldIndex] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});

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
        const initialCommand = svc.subcommands[0] ?? "";
        setSelectedCommandKey(initialCommand);
        setFieldValues(createInitialFieldValues(getCommandSchema(svc.key, initialCommand)));
        setActiveFieldIndex(0);
        setQueryFocus("command");
        setQueryError(null);
        setScreen({ id: "query", service: svc });
      } else if (input === "q") {
        exit();
    }
  }

  function handleQueryInput(_input: string, key: { tab?: boolean; escape?: boolean; return?: boolean; upArrow?: boolean; downArrow?: boolean }) {
    const queryScreen = screen as { service: ServiceInfo };
    const subcommands = queryScreen.service.subcommands;
    const currentCommandKey = selectedCommandKey || subcommands[0] || "";
    const commandSchema = getCommandSchema(queryScreen.service.key, currentCommandKey);
    const fields = commandSchema?.fields ?? [];

    if (queryFocus === "command") {
      const currentIndex = Math.max(0, subcommands.indexOf(currentCommandKey));

      if (key.upArrow) {
        const nextCommand = subcommands[Math.max(0, currentIndex - 1)] || subcommands[0] || "";
        setSelectedCommandKey(nextCommand);
        setFieldValues(createInitialFieldValues(getCommandSchema(queryScreen.service.key, nextCommand)));
        setActiveFieldIndex(0);
      } else if (key.downArrow) {
        const nextCommand = subcommands[Math.min(subcommands.length - 1, currentIndex + 1)] || subcommands[0] || "";
        setSelectedCommandKey(nextCommand);
        setFieldValues(createInitialFieldValues(getCommandSchema(queryScreen.service.key, nextCommand)));
        setActiveFieldIndex(0);
      } else if (key.return) {
        if (!commandSchema) {
          setQueryError("No command schema found for this selection");
          return;
        }

        if (fields.length === 0) {
          const argsResult = buildCommandArgs(queryScreen.service.key, commandSchema, fieldValues);
          setQueryError(null);
          const preview = buildCommandPreview(argsResult.args);
          const svc = queryScreen.service;
          setScreen({ id: "loading", service: svc, query: preview });
          import("../utils/python-bridge.js").then(({ runQuery }) => {
            const result = runQuery(argsResult.args);
            setScrollOffset(0);
            setScreen({ id: "result", service: svc, query: preview, result });
          });
          return;
        }

        setQueryFocus("fields");
        setActiveFieldIndex(0);
      } else if (key.escape) {
        setScreen({ id: "menu" });
      }
    } else {
      if (key.escape) {
        setQueryFocus("command");
      } else if (key.tab && fields.length > 1) {
        setActiveFieldIndex((index) => (index + 1) % fields.length);
      } else if (key.return) {
        if (!commandSchema) {
          setQueryError("No command schema found for this selection");
          return;
        }

        const argsResult = buildCommandArgs(queryScreen.service.key, commandSchema, fieldValues);
        if (!argsResult.ok) {
          const labels = argsResult.missingFields.map((field) => field.label).join(", ");
          setQueryError(`Please fill in required fields: ${labels}`);
          return;
        }

        setQueryError(null);
        const preview = buildCommandPreview(argsResult.args);
        const svc = queryScreen.service;
        setScreen({ id: "loading", service: svc, query: preview });
        import("../utils/python-bridge.js").then(({ runQuery }) => {
          const result = runQuery(argsResult.args);
          setScrollOffset(0);
          setScreen({ id: "result", service: svc, query: preview, result });
        });
      }
    }
  }

  function handleResultInput(input: string, key: { upArrow?: boolean; downArrow?: boolean; escape?: boolean }) {
    const resultScreen = screen as { result: QueryResult; service: ServiceInfo };
    const lineCount = resultScreen.result.ok
      ? formatResultSections({ data: resultScreen.result.data, warnings: resultScreen.result.warnings }).dataLines.length
      : resultScreen.result.data.split("\n").length;

    if (key.upArrow) {
      setScrollOffset((o) => Math.max(0, o - 1));
    } else if (key.downArrow) {
      setScrollOffset((o) => Math.min(o + 1, Math.max(0, lineCount - 20)));
    } else if (key.escape) {
      setScreen({ id: "menu" });
    } else if (input === "n") {
      const svc = resultScreen.service;
      const initialCommand = svc.subcommands[0] ?? "";
      setSelectedCommandKey(initialCommand);
      setFieldValues(createInitialFieldValues(getCommandSchema(svc.key, initialCommand)));
      setActiveFieldIndex(0);
      setQueryFocus("command");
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
          selectedCommand={getCommandSchema(screen.service.key, selectedCommandKey || screen.service.subcommands[0] || "") as CommandSchema | undefined}
          focus={queryFocus}
          error={queryError}
          fieldValues={fieldValues}
          setFieldValues={setFieldValues}
          activeFieldIndex={activeFieldIndex}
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
