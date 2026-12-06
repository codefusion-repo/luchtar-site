# Luchtar site

Aplica la metodología de la instalación central vigente y verificable de Project OS. Recupera [PROJECT_OS.md](https://github.com/codefusion-repo/project-os-v3/blob/main/PROJECT_OS.md), el workflow pertinente y el adapter de la superficie ([terminal](https://github.com/codefusion-repo/project-os-v3/blob/main/adapters/terminal-agent.md) o [Browser](https://github.com/codefusion-repo/project-os-v3/blob/main/adapters/browser-chat.md)) desde esa revisión central.

Mantén Astro estático con TypeScript y CSS nativo, npm con lockfile y Node 24. Conserva la composición compartida de `/` y `/es/` y la paridad del contenido. Preserva los SVG V6 de `public/brand/` byte por byte. Valida con `npm ci`, `npm run check`, `npm run build` y `npm run smoke`.
