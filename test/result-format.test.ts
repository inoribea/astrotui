import test from "node:test";
import assert from "node:assert/strict";

import {
  extractWarningLines,
  formatResultSections,
  formatTableRow,
  formatMultiColumnList,
  isTableLikeOutput,
  parseTableColumns,
  detectSingleColumnTable,
} from "../src/utils/result-format.ts";

test("extractWarningLines keeps meaningful stderr notices on successful runs", () => {
  const warnings = extractWarningLines("WARNING: cached table metadata\n\nNotice: using fallback mirror\n");

  assert.deepEqual(warnings, [
    "WARNING: cached table metadata",
    "Notice: using fallback mirror",
  ]);
});

test("formatResultSections separates notices from data lines", () => {
  const sections = formatResultSections({
    data: [
      "Warning: truncated to 50 rows",
      "",
      "main_id    ra          dec",
      "M 31       10.6847083  41.2687500",
    ].join("\n"),
    warnings: ["Notice: using cached response"],
  });

  assert.deepEqual(sections.warningLines, [
    "Notice: using cached response",
    "Warning: truncated to 50 rows",
  ]);
  assert.deepEqual(sections.dataLines, [
    "main_id    ra          dec",
    "M 31       10.6847083  41.2687500",
  ]);
});

test("isTableLikeOutput detects aligned table output", () => {
  assert.equal(
    isTableLikeOutput([
      "main_id    ra          dec",
      "M 31       10.6847083  41.2687500",
    ]),
    true,
  );

  assert.equal(
    isTableLikeOutput([
      "Resolved object M31 successfully.",
      "Returned one matching row.",
    ]),
    false,
  );
});

test("parseTableColumns parses whitespace-separated table", () => {
  const table = parseTableColumns([
    "main_id    ra          dec        otype",
    "M 31       10.6847083  41.2687500  Galaxy",
    "NGC 224    10.6847083  41.2687500  Galaxy",
  ]);

  assert.ok(table, "should parse a valid table");
  assert.deepEqual(table.headers, ["main_id", "ra", "dec", "otype"]);
  assert.equal(table.rows.length, 2);
  assert.equal(table.rows[0][0], "M 31");
  assert.equal(table.rows[1][0], "NGC 224");
  assert.equal(table.columnWidths.length, 4);
});

test("parseTableColumns parses pipe-separated table", () => {
  const table = parseTableColumns([
    "main_id | ra | dec | otype",
    "M 31 | 10.68 | 41.27 | Galaxy",
  ]);

  assert.ok(table, "should parse a pipe-separated table");
  assert.deepEqual(table.headers, ["main_id", "ra", "dec", "otype"]);
  assert.equal(table.rows.length, 1);
});

test("parseTableColumns returns null for non-table output", () => {
  assert.equal(
    parseTableColumns(["Resolved object M31 successfully."]),
    null,
  );
  assert.equal(parseTableColumns([]), null);
});

test("formatTableRow aligns columns with padding", () => {
  const row = formatTableRow(["M 31", "10.68", "41.27"], [10, 8, 8]);

  assert.equal(row, "M 31        10.68     41.27");
});

test("detectSingleColumnTable detects rich table output with single column", () => {
  const input = [
    " 可用 HEASARC ",
    "     任务     ",
    "┏━━━━━━━━━━━━┓",
    "┃ name       ┃",
    "┡━━━━━━━━━━━━┩",
    "│ \"first\"    │",
    "├────────────┤",
    "│ a1         │",
    "├────────────┤",
    "│ a1point    │",
    "├────────────┤",
    "│ a2lcpoint  │",
    "└────────────┘",
    "... and 1002 more rows. Use --max-rows-display -1 to display all rows.",
    "  Total rows: 1027",
  ];

  const result = detectSingleColumnTable(input);
  assert.ok(result, "should detect single column table");
  assert.equal(result.header, "name");
  assert.equal(result.total, 1027);
  assert.equal(result.items.length, 4);
  assert.equal(result.items[0], "first");
  assert.equal(result.items[1], "a1");
});

test("detectSingleColumnTable returns null for multi-column table", () => {
  const input = [
    "main_id    ra          dec",
    "M 31       10.6847083  41.2687500",
  ];

  assert.equal(detectSingleColumnTable(input), null);
});

test("detectSingleColumnTable returns null for short output", () => {
  assert.equal(detectSingleColumnTable(["just one line"]), null);
  assert.equal(detectSingleColumnTable([]), null);
});

test("formatMultiColumnList arranges items in columns", () => {
  const items = ["a1", "a2", "a3", "b1", "b2", "b3", "c1", "c2"];
  const result = formatMultiColumnList(items, 4, 20);

  assert.ok(result.length <= items.length, "should not exceed item count");
  assert.ok(result.length > 0, "should produce output");
  assert.ok(result[0].includes("a1"), "first row should contain a1");
});
