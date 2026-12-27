#!/usr/bin/env node
import { buildClientConfig, buildRetouchCall, MCP_URL, OPENAPI_URL, RETOUCH_PRESETS } from '../src/mcp-kit.mjs';

const args = process.argv.slice(2);
if (args.includes('--config')) {
  console.log(JSON.stringify(buildClientConfig(), null, 2));
  process.exit(0);
}
if (args.includes('--presets')) {
  for (const [k, v] of Object.entries(RETOUCH_PRESETS)) {
    console.log(`${k.padEnd(10)} ${v.model.padEnd(15)} ${v.label}`);
  }
  process.exit(0);
}
const get = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const preset = get('--preset', 'portrait');
const res = get('--res', '2K');
console.log(JSON.stringify({ endpoint: MCP_URL, openapi: OPENAPI_URL, request: buildRetouchCall(preset, res) }, null, 2));
