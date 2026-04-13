export interface FormattedResultSections {
  warningLines: string[];
  dataLines: string[];
}

const WARNING_PREFIX = /^(?:warning|notice|warn)\s*[:\-]?\s*/i;

export function extractWarningLines(stderr: string): string[] {
  return stderr
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .filter((line) => WARNING_PREFIX.test(line));
}

export function formatResultSections(input: { data: string; warnings?: string[] }): FormattedResultSections {
  const lines = input.data.split("\n");
  const warningLines = [...(input.warnings ?? [])];
  const dataLines: string[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed && dataLines.length === 0) {
      continue;
    }

    if (WARNING_PREFIX.test(trimmed)) {
      warningLines.push(trimmed);
      continue;
    }

    dataLines.push(rawLine);
  }

  while (dataLines.length > 0 && dataLines[0]?.trim() === "") {
    dataLines.shift();
  }

  while (dataLines.length > 0 && dataLines[dataLines.length - 1]?.trim() === "") {
    dataLines.pop();
  }

  return {
    warningLines: dedupeLines(warningLines),
    dataLines,
  };
}

export function isTableLikeOutput(lines: string[]): boolean {
  const meaningfulLines = lines.filter((line) => line.trim().length > 0);

  if (meaningfulLines.length < 2) {
    return false;
  }

  const [header, firstRow] = meaningfulLines;
  return hasTableSeparators(header) && hasTableSeparators(firstRow);
}

function hasTableSeparators(line: string): boolean {
  return /\S\s{2,}\S/.test(line) || /\|/.test(line);
}

export interface ParsedTable {
  headers: string[];
  rows: string[][];
  columnWidths: number[];
}

export function parseTableColumns(lines: string[]): ParsedTable | null {
  const meaningful = lines.filter((line) => line.trim().length > 0);
  if (meaningful.length < 2) return null;

  const separator = detectSeparator(meaningful[0]);
  if (!separator) return null;

  const headers = splitRow(meaningful[0], separator);
  const rows = meaningful.slice(1).map((line) => splitRow(line, separator));

  if (headers.length < 2) return null;

  const columnWidths = headers.map((header, columnIndex) =>
    Math.max(
      header.trim().length,
      ...rows.map((row) => (row[columnIndex] ?? "").trim().length),
    ),
  );

  return { headers, rows, columnWidths };
}

function detectSeparator(line: string): string | null {
  if (line.includes("|")) return "|";
  if (/\S\s{2,}\S/.test(line)) return "whitespace";
  if (line.includes("\t")) return "tab";
  return null;
}

function splitRow(line: string, separator: string): string[] {
  if (separator === "|") {
    return line.split("|").map((cell) => cell.trim()).filter((cell) => cell.length > 0);
  }

  if (separator === "tab") {
    return line.split("\t").map((cell) => cell.trim());
  }

  return line.split(/\s{2,}/).map((cell) => cell.trim()).filter((cell) => cell.length > 0);
}

export function formatTableRow(cells: string[], widths: number[]): string {
  return cells.map((cell, index) => cell.trim().padEnd(widths[index] ?? 0)).join("  ").trimEnd();
}

export interface SingleColumnData {
  items: string[];
  header: string;
  total: number;
}

export function detectSingleColumnTable(lines: string[]): SingleColumnData | null {
  const meaningful = lines.filter((line) => line.trim().length > 0);
  if (meaningful.length < 5) return null;

  const borderPattern = /^[┏┗┣┡┃┠├┼╋╂─━┬┴┼╋]+$/;
  const dataLines: string[] = [];
  let header: string | null = null;
  let totalLine: string | null = null;
  let seenDataStart = false;

  for (const line of meaningful) {
    const trimmed = line.trim();
    if (borderPattern.test(trimmed)) continue;

    const totalMatch = trimmed.match(/Total rows:\s*(\d+)/i);
    if (totalMatch) {
      totalLine = totalMatch[1];
      continue;
    }

    if (trimmed.startsWith("... and")) continue;

    if (trimmed.startsWith("┃") || trimmed.startsWith("│")) {
      const cell = trimmed.replace(/^[┃│]\s*/, "").replace(/\s*[┃│]\s*$/, "").trim();

      if (!seenDataStart && trimmed.includes("━")) {
        continue;
      }

      if (!seenDataStart) {
        if (trimmed.startsWith("┃")) {
          header = cell;
          continue;
        }
      }

      if (trimmed.startsWith("│")) {
        seenDataStart = true;
        const cleanCell = cell.replace(/^"(.*)"$/, "$1");
        if (cleanCell) {
          dataLines.push(cleanCell);
        }
      }
    }
  }

  if (dataLines.length < 3) return null;

  const multiColumnLines = meaningful.filter((line) => !borderPattern.test(line.trim()));
  const hasMultiColumn = multiColumnLines.some((line) => /\S\s{2,}\S/.test(line) && !line.trim().startsWith("│") && !line.trim().startsWith("┃"));
  if (hasMultiColumn) return null;

  return {
    items: dataLines,
    header: header ?? "name",
    total: totalLine ? parseInt(totalLine, 10) : dataLines.length,
  };
}

export function formatMultiColumnList(items: string[], columnWidth: number, terminalWidth: number): string[] {
  const gap = 2;
  const columns = Math.max(1, Math.floor((terminalWidth + gap) / (columnWidth + gap)));
  const rows = Math.ceil(items.length / columns);
  const result: string[] = [];

  for (let row = 0; row < rows; row++) {
    const parts: string[] = [];
    for (let col = 0; col < columns; col++) {
      const index = row + col * rows;
      if (index < items.length) {
        parts.push(items[index].padEnd(columnWidth));
      }
    }
    result.push(parts.join("  ").trimEnd());
  }

  return result;
}

function dedupeLines(lines: string[]): string[] {
  return [...new Set(lines.map((line) => line.trim()).filter(Boolean))];
}