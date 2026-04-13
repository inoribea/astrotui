import { Box, Text } from "ink";
import type { QueryResult } from "../utils/python-bridge.js";
import type { ServiceInfo } from "../utils/services.js";
import {
  formatResultSections,
  isTableLikeOutput,
  parseTableColumns,
  formatTableRow,
  detectSingleColumnTable,
  formatMultiColumnList,
} from "../utils/result-format.js";

interface ResultViewProps {
  service: ServiceInfo;
  query: string;
  result: QueryResult;
  scrollOffset: number;
}

const MAX_VISIBLE_LINES = 24;
const TERMINAL_WIDTH = 80;

export function ResultView({ service, query, result, scrollOffset }: ResultViewProps) {
  if (!result.ok) {
    return renderErrorView(service, query, result);
  }

  const sections = formatResultSections({ data: result.data, warnings: result.warnings });
  const hasTable = isTableLikeOutput(sections.dataLines);
  const table = hasTable ? parseTableColumns(sections.dataLines) : null;
  const singleColumn = !hasTable ? detectSingleColumnTable(sections.dataLines) : null;

  let displayLines: string[];
  let totalDataLines: number;

  if (singleColumn) {
    const maxItemWidth = Math.max(...singleColumn.items.map((item) => item.length));
    const columnWidth = Math.min(maxItemWidth + 2, 24);
    displayLines = formatMultiColumnList(singleColumn.items, columnWidth, TERMINAL_WIDTH);
    totalDataLines = singleColumn.total;
  } else {
    displayLines = sections.dataLines;
    totalDataLines = sections.dataLines.length;
  }

  const visibleLines = displayLines.slice(scrollOffset, scrollOffset + MAX_VISIBLE_LINES);
  const lineNumberWidth = String(totalDataLines).length;
  const showLineNumbers = totalDataLines > MAX_VISIBLE_LINES;

  return (
    <Box flexDirection="column" paddingX={1}>
      <Box flexDirection="column" borderStyle="round" borderColor="green" paddingX={1} marginBottom={1}>
        <Text bold color="green">✓ Query summary</Text>
        <Text>
          <Text bold>{service.label}</Text>
          <Text dimColor> → </Text>
          <Text>{query}</Text>
        </Text>
        <Text dimColor>
          {singleColumn ? `${singleColumn.total} items` : hasTable ? "Table result" : "Text result"}
          {" · "}{totalDataLines} line{totalDataLines !== 1 ? "s" : ""}
          {singleColumn && singleColumn.items.length < singleColumn.total ? ` (showing ${singleColumn.items.length} of ${singleColumn.total})` : ""}
          {sections.warningLines.length > 0 ? ` · ${sections.warningLines.length} warning${sections.warningLines.length !== 1 ? "s" : ""}` : ""}
        </Text>
      </Box>

      {sections.warningLines.length > 0 && (
        <Box flexDirection="column" borderStyle="round" borderColor="yellow" paddingX={1} marginBottom={1}>
          <Text bold color="yellow">Warnings</Text>
          {sections.warningLines.map((line, index) => (
            <Text key={`warning-${index}`} color="yellow">• {line}</Text>
          ))}
        </Box>
      )}

      <Box flexDirection="column" borderStyle="round" borderColor={hasTable ? "cyan" : singleColumn ? "green" : "gray"} paddingX={1}>
        <Text bold color={hasTable ? "cyan" : singleColumn ? "green" : undefined}>
          {hasTable ? "Data table" : singleColumn ? `${singleColumn.header} list` : "Data output"}
        </Text>
        {visibleLines.length > 0 ? (
          visibleLines.map((line, index) => {
            const absoluteIndex = scrollOffset + index;
            const isHeader = hasTable && absoluteIndex === 0;
            const lineNum = showLineNumbers
              ? String(absoluteIndex + 1).padStart(lineNumberWidth) + " │ "
              : "";

            if (table && isHeader) {
              return (
                <Text key={`data-${absoluteIndex}`} color="cyan" bold>
                  {lineNum}{formatTableRow(table.headers, table.columnWidths)}
                </Text>
              );
            }

            if (table && !isHeader) {
              const rowIndex = absoluteIndex - 1;
              const row = table.rows[rowIndex];
              if (row) {
                return (
                  <Text key={`data-${absoluteIndex}`}>
                    {lineNum}{formatTableRow(row, table.columnWidths)}
                  </Text>
                );
              }
            }

            return (
              <Text key={`data-${absoluteIndex}`} color={isHeader ? "cyan" : undefined} bold={isHeader}>
                {lineNum}{line || " "}
              </Text>
            );
          })
        ) : (
          <Text dimColor>No data returned.</Text>
        )}

        {totalDataLines > MAX_VISIBLE_LINES && (
          <Text dimColor>
            ── Line {scrollOffset + 1}-{Math.min(scrollOffset + MAX_VISIBLE_LINES, totalDataLines)} of {totalDataLines} ──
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

function renderErrorView(service: ServiceInfo, query: string, result: QueryResult) {
  const errorHints = getErrorHints(result);

  return (
    <Box flexDirection="column" paddingX={1}>
      <Box flexDirection="column" borderStyle="round" borderColor="red" paddingX={1} marginBottom={1}>
        <Text bold color="red">✗ Query summary</Text>
        <Text>
          <Text bold>{service.label}</Text>
          <Text dimColor> → </Text>
          <Text>{query}</Text>
        </Text>
        <Text dimColor>Error type: {result.errorType ?? "unknown"}</Text>
      </Box>

      <Box flexDirection="column" borderStyle="round" borderColor="yellow" paddingX={1} marginBottom={1}>
        <Text bold color="yellow">Warnings / notices</Text>
        {errorHints.map((hint, index) => (
          <Text key={`hint-${index}`} color="yellow">• {hint}</Text>
        ))}
      </Box>

      <Box flexDirection="column" borderStyle="round" borderColor="red" paddingX={1}>
        <Text bold color="red">Error details</Text>
        <Text color="red">{result.error || result.data}</Text>
      </Box>

      <Box marginTop={1} gap={2}>
        <Text dimColor>n New query</Text>
        <Text dimColor>Esc Menu</Text>
        <Text dimColor>q Quit</Text>
      </Box>
    </Box>
  );
}

function getErrorHints(result: QueryResult): string[] {
  switch (result.errorType) {
    case "syntax":
      return ["The Python backend reported a syntax error."];
    case "runtime":
      return [
        "This may be a backend bug or version issue.",
        "Try: npm run build && npm start, or update the astrocli package.",
      ];
    case "network":
      return ["Check your network connection and try again."];
    default:
      return ["No additional notices."];
  }
}