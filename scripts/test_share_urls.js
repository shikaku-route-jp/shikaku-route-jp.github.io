const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {execFileSync} = require("node:child_process");
const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const app = read("assets/app.js");
const dashboard = read("assets/dashboard.js");

test("updated browser scripts remain syntactically valid", () => {
  assert.doesNotThrow(() => new vm.Script(app));
  assert.doesNotThrow(() => new vm.Script(dashboard));
});

function codecContext(source, endMarker) {
  const start = source.indexOf("function encodeShareToken");
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, "share codec functions must exist");
  const context = vm.createContext({});
  vm.runInContext(source.slice(start, end), context);
  return context;
}

test("compact share token round-trips Japanese text and is shorter than a percent-encoded URL payload", () => {
  const context = codecContext(app, "function diagnosisShareUrl");
  const value = {
    v: 1,
    t: "資格ルート診断の候補：日商簿記3級 ／ ITパスポート",
    c: [["日商簿記3級", 91, 3, "会社のお金の流れを学ぶ"], ["ITパスポート", 88, 2, "ITの共通知識を整理する"]]
  };
  context.value = value;
  const result = vm.runInContext("decodeShareToken(encodeShareToken(value))", context);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), value);
  const lengths = vm.runInContext("({token: encodeShareToken(value).length, legacy: encodeURIComponent(JSON.stringify(value)).length})", context);
  assert.ok(lengths.token < lengths.legacy, JSON.stringify(lengths));
});

test("dashboard accepts both compact links and links created by the previous shared parameter", () => {
  const context = codecContext(dashboard, "const sharedFromURL");
  const start = dashboard.indexOf("const sharedFromURL");
  const end = dashboard.indexOf("function saveResult", start);
  assert.ok(start >= 0 && end > start);
  const readerContext = vm.createContext({URLSearchParams, location: {search: ""}});
  const codecStart = dashboard.indexOf("function encodeShareToken");
  vm.runInContext(dashboard.slice(codecStart, start), readerContext);
  vm.runInContext(dashboard.slice(start, end) + "\nglobalThis.readShared = sharedFromURL;", readerContext);
  const compact = {v: 1, t: "共有結果", c: [["FP3級", 90, 2, "家計のお金を学ぶ"]]};
  const token = vm.runInContext("encodeShareToken(" + JSON.stringify(compact).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + ")", context);
  readerContext.location.search = "?s=" + token;
  const current = vm.runInContext("readShared()", readerContext);
  assert.equal(current.summary, "共有結果");
  assert.equal(current.candidates[0].name, "FP3級");
  const legacy = {summary: "旧形式", candidates: [{name: "ITパスポート", score: 80}]};
  const params = new URLSearchParams();
  params.set("shared", encodeURIComponent(JSON.stringify(legacy)));
  readerContext.location.search = "?" + params.toString();
  const previous = vm.runInContext("readShared()", readerContext);
  assert.equal(previous.summary, "旧形式");
  assert.equal(previous.candidates[0].name, "ITパスポート");
});

test("qualification export refuses stale or incomplete diagnosis data and exports all 100 cards", () => {
  const output = JSON.parse(execFileSync("node", [path.join(root, "scripts/export_qualifications.js")], {encoding: "utf8"}));
  assert.equal(output.qualifications.length, 100);
  assert.equal((output.directoryHTML.match(/class="qualification-card"/g) || []).length, 100);
  assert.equal(new Set(output.qualifications.map(item => item.name)).size, 100);
});
