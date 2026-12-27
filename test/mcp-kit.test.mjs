import test from 'node:test';
import assert from 'node:assert/strict';
import { buildClientConfig, buildRetouchCall, computeLumaStats, PLANS } from '../src/mcp-kit.mjs';

test('buildClientConfig returns valid Streamable HTTP MCP config', () => {
  const cfg = buildClientConfig('veida-ai');
  assert.equal(cfg.mcpServers['veida-ai'].type, 'http');
  assert.equal(cfg.mcpServers['veida-ai'].url, 'https://veida.ai/api/mcp');
  assert.throws(() => buildClientConfig('bad key!'), /Invalid MCP server key/);
});

test('buildRetouchCall builds valid Nano Banana 3 photo retouch payload', () => {
  const req = buildRetouchCall('product', '4K');
  assert.equal(req.method, 'tools/call');
  assert.equal(req.params.arguments.model, 'nano-banana-3');
  assert.equal(req.params.arguments.resolution, '4K');
  assert.throws(() => buildRetouchCall('unknown', '2K'), /Unknown retouch preset/);
});

test('computeLumaStats measures brightness and highlight/shadow clipping accurately', () => {
  // 2 pixels: pure white (255,255,255,255) and pure black (0,0,0,255)
  const stats = computeLumaStats(new Uint8ClampedArray([255, 255, 255, 255, 0, 0, 0, 255]));
  assert.equal(stats.pixels, 2);
  assert.equal(stats.meanLuma, 127.5);
  assert.equal(stats.highlightClipPct, 50);
  assert.equal(stats.shadowClipPct, 50);
});

test('PLANS reflects verified flat monthly unlimited tiers', () => {
  assert.equal(PLANS.free.cardRequired, false);
  assert.equal(PLANS.basic.priceMonthlyUsd, 14.99);
  assert.equal(PLANS.plus.priceMonthlyUsd, 24.99);
});
