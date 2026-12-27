/**
 * Zero-dependency OpenAPI 3.1 & Streamable HTTP MCP helper kit for Veida AI.
 * Live MCP endpoint: https://veida.ai/api/mcp
 * Live OpenAPI 3.1:  https://veida.ai/api/v1/openapi.json
 */

export const VEIDA_HOME = 'https://veida.ai/';
export const MCP_URL = 'https://veida.ai/api/mcp';
export const OPENAPI_URL = 'https://veida.ai/api/v1/openapi.json';

export const PLANS = Object.freeze({
  free: { name: 'Free (Google Sign-In)', priceMonthlyUsd: 0, models: ['veida-ai-image-v1'], unlimited: true, cardRequired: false },
  basic: { name: 'Basic', priceMonthlyUsd: 14.99, models: ['gpt-image-2-5', 'gpt-image-2-6'], maxResolution: '2K', unlimited: true },
  plus: { name: 'Plus', priceMonthlyUsd: 24.99, modelCount: 14, maxResolution: '4K', unlimited: true },
  pro: { name: 'Pro', priceMonthlyUsd: 89.99, modelCount: 14, maxResolution: '4K', unlimited: true },
  max: { name: 'Max', priceMonthlyUsd: 149.99, modelCount: 14, maxResolution: '4K', unlimited: true },
});

export const RETOUCH_PRESETS = Object.freeze({
  portrait: {
    id: 'portrait',
    label: 'Natural Daylight Portrait',
    model: 'nano-banana-3',
    prompt: 'Clear temporary skin blemishes and forehead shine while preserving natural skin pores, facial identity, and daylight balance.',
  },
  headshot: {
    id: 'headshot',
    label: 'Office Headshot Cleanup',
    model: 'nano-banana-3',
    prompt: 'Tidy stray flyaway hairs and soften uneven overhead shadow while keeping natural facial features and crisp suit texture.',
  },
  product: {
    id: 'product',
    label: 'E-Commerce Bottle & Label Cleanup',
    model: 'nano-banana-3',
    prompt: 'Remove surface lint, micro-scuffs, and harsh window glare on glass while preserving every printed label character intact.',
  },
  jewelry: {
    id: 'jewelry',
    label: 'Macro Jewelry Glare Cleanup',
    model: 'nano-banana-3',
    prompt: 'Clean micro-dust and distracting room reflections on gold surfaces while keeping sharp metallic facets and natural luster.',
  },
});

export function buildClientConfig(serverName = 'veida-ai') {
  if (!/^[a-z0-9_-]{2,40}$/i.test(serverName)) {
    throw new Error(`Invalid MCP server key: ${serverName}`);
  }
  return {
    mcpServers: {
      [serverName]: {
        type: 'http',
        url: MCP_URL,
      },
    },
  };
}

export function buildJsonRpc(method, params = {}, id = 1) {
  if (!method || typeof method !== 'string') throw new Error('JSON-RPC method is required.');
  return { jsonrpc: '2.0', id, method, params };
}

export function buildRetouchCall(presetKey = 'portrait', resolution = '2K') {
  const preset = RETOUCH_PRESETS[presetKey];
  if (!preset) throw new Error(`Unknown retouch preset: ${presetKey}`);
  if (!['1K', '2K', '4K'].includes(resolution)) throw new Error(`Unsupported resolution: ${resolution}`);
  return buildJsonRpc('tools/call', {
    name: 'edit_image',
    arguments: {
      model: preset.model,
      resolution,
      prompt: preset.prompt,
    },
  });
}

export function computeLumaStats(rgba) {
  if (!rgba || rgba.length < 4) throw new Error('RGBA buffer must contain at least one pixel.');
  let sum = 0, clippedHi = 0, clippedLo = 0;
  const count = Math.floor(rgba.length / 4);
  for (let i = 0; i < count * 4; i += 4) {
    const luma = 0.2126 * rgba[i] + 0.7152 * rgba[i + 1] + 0.0722 * rgba[i + 2];
    sum += luma;
    if (luma >= 245) clippedHi++;
    if (luma <= 10) clippedLo++;
  }
  return {
    pixels: count,
    meanLuma: Number((sum / count).toFixed(2)),
    highlightClipPct: Number(((clippedHi / count) * 100).toFixed(2)),
    shadowClipPct: Number(((clippedLo / count) * 100).toFixed(2)),
  };
}
