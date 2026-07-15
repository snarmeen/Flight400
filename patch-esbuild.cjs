// patch-esbuild.cjs — re-run after every npm install
'use strict';
const fs = require('fs');
const wasmPath = require.resolve('esbuild-wasm/bin/esbuild');
const mainPath = require.resolve('esbuild/lib/main.js');
let src = fs.readFileSync(mainPath, 'utf8');
const OLD = 'var ESBUILD_BINARY_PATH = process.env.ESBUILD_BINARY_PATH || ESBUILD_BINARY_PATH;';
const NEW =
  `var ESBUILD_BINARY_PATH = process.env.ESBUILD_BINARY_PATH || ` +
  `(require('os').platform() === 'os400' ? '${wasmPath}' : ESBUILD_BINARY_PATH);`;
if (src.includes(OLD)) {
  fs.writeFileSync(mainPath, src.replace(OLD, NEW));
  console.log('esbuild patched for os400 ->', wasmPath);
} else {
  console.log('pattern not found — already patched or esbuild version changed');
}
