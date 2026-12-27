import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const root = process.argv[2],
  out = root + "/complete/";
const runs = readdirSync(out);
assert.equal(runs.length, 1);
const read = (f) => readFileSync(out + runs[0] + "/" + f, "utf8");
const report = JSON.parse(read("intelligence.json"));
assert.deepEqual(report.parse_errors, []);
const { total_files, total_lines, languages } = report.metrics;
assert.equal(
  Object.values(languages).reduce((a, b) => a + b),
  total_files,
);
assert.equal(total_files, 780);
assert.ok(read("llms.txt").includes("Code files: " + total_files));
const paths = ["src/parser.rs", "tests/parser_precedence.rs"];
const tree = read("FILE_TREE.md").split("\n");
const entries = paths.map((path) => {
  const name = path.split("/")[1];
  const entry = tree.find((line) => line.includes("[F] " + name + " (Rust,"));
  assert.ok(entry);
  return entry.trim();
});
const source = readFileSync(root + "/kujo/" + paths[0], "utf8").split("\n");
const test = readFileSync(root + "/kujo/" + paths[1], "utf8").split("\n");
assert.ok(source[1544].includes("fn parse_binary"));
assert.ok(test[64].includes("1 + 2 * 3"));
assert.ok(test[65].includes("(+ 1 (* 2 3))"));
console.log(
  JSON.stringify(
    {
      version: report.tool.version,
      total_files,
      total_lines,
      languages,
      paths,
      entries,
      parser: source.slice(1554, 1556).map((s) => s.trim()),
      test: test.slice(64, 66).map((s) => s.trim()),
    },
    null,
    2,
  ),
);
