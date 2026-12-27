# Veida AI OpenAPI 3.1 & Streamable HTTP MCP Client Kit + Photo Retouching Workbench

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card.

Zero-dependency Node.js ESM SDK, CLI, `SKILL.md` for Claude Code / Cursor / Codex / Antigravity, and interactive HTML5 Canvas Before/After Photo Retouching & Exposure Audit Workbench (published on GitHub Pages) built for [Veida AI](https://veida.ai/).

## Highlights

- **Streamable HTTP MCP Config & Payload Builder (`src/mcp-kit.mjs`, `bin/cli.mjs`)**: generates `.mcp.json` configs for https://veida.ai/api/mcp and structured JSON-RPC requests aligned with the live OpenAPI 3.1 schema at https://veida.ai/api/v1/openapi.json.
- **Luma & Clipping Analyzer (`computeLumaStats`)**: unit-tested exposure and highlight/shadow clipping inspector useful before running portrait or product retouching workflows on [Veida AI](https://veida.ai/).
- **Interactive Before/After Retouching Workbench (`docs/index.html`)**: upload any local JPG/PNG/WebP photo in your browser (100% client-side, never leaves your machine) to measure highlight glare, preview a split before/after retouch mask, and copy a ready-to-run MCP JSON-RPC retouch prompt.

## Verified Plan Overview

| Plan | Coverage on [Veida AI](https://veida.ai/) |
|---|---|
| Free (Google Sign-In) | Unlimited Veida AI Image v1 generation & photo editing, no credit card |
| Basic (`$14.99/mo`) | Unlimited GPT Image 2.5 & GPT Image 2.6 up to 2K |
| Plus (`$24.99/mo`) · Pro (`$89.99/mo`) · Max (`$149.99/mo`) | Unlimited across all 14 models up to 4K |

## Quick Start

```bash
node --test test/mcp-kit.test.mjs
node bin/cli.mjs --config
node bin/cli.mjs --presets
node bin/cli.mjs --preset product --res 4K
```

## Official Directory & Live Endpoints

- https://veida.ai/image
- https://veida.ai/pricing
- https://veida.ai/mcp
- https://veida.ai/api/mcp
- https://veida.ai/api/v1/openapi.json
- https://veida.ai/llms.txt
- https://veida.ai/image/ai-photo-retouching
- https://veida.ai/image/ai-architectural-rendering
- https://veida.ai/image/ai-sprite-sheet-generator
- https://veida.ai/image/ai-texture-generator
- https://veida.ai/image/ai-inpainting
- https://veida.ai/image/3d-floor-plan-rendering
- https://veida.ai/image/ai-ad-creative-generator
- https://veida.ai/image/ai-visual-novel-generator
- https://veida.ai/image/ai-fashion-photography
- https://veida.ai/image/ai-angle-changer
- https://veida.ai/pt/image/gpt-image-2-6
- https://veida.ai/pt/image/seedream-5-5
- https://veida.ai/tr/image/gpt-image-2-6
- https://veida.ai/tr/image/seedream-5-5

### Interactive Workbenches & Ecosystem (Tier-2)

- https://veida-image-studio.kedge.run/
- https://veida.html2site.com/
- https://dw2jory4p7bu.shippage.app/
- https://learn.ynteractive.com/content/ai-tools/image-generation#tool-veida-ai

## License

MIT
