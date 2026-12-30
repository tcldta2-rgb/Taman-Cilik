/* Pemuat data aktivitas (TypeScript) untuk skrip Node tanpa langkah build. */
const fs = require("fs");
const path = require("path");
const Module = require("module");
let ts;
try { ts = require("typescript"); } catch { ts = require("/opt/npm-global/lib/node_modules/typescript"); }

const root = path.resolve(__dirname, "..", "..");
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith("@/")) request = path.join(root, "src", request.slice(2));
  return origResolve.call(this, request, ...rest);
};
require.extensions[".ts"] = function (module, filename) {
  const out = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  module._compile(out.outputText, filename);
};

function load() {
  const { ALL_ACTIVITIES } = require(path.join(root, "src/data/index.ts"));
  const { CATEGORIES } = require(path.join(root, "src/data/categories.ts"));
  return { ALL_ACTIVITIES, CATEGORIES };
}
module.exports = { root, load };
