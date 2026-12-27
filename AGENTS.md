# Agente de terminal

Antes de actuar, recupera y aplica el único documento central de `codefusion-repo/project-os-v3`, `PROJECT_OS.md`.

Ejecuta `luchtar --methodology` y comprueba que la lectura verificada termine correctamente y muestre el SHA central. Si dispones de `methodology_context()`, puedes usar su respuesta completa para la misma revisión. Sin instalación, verifica el archivo en la revisión integrada aplicable del repositorio canónico.

Si no puedes verificar la procedencia y la revisión, detén las mutaciones e informa el motivo.

## Notas técnicas del proyecto

Mantén la paridad de `/` y `/es/` en Astro estático y conserva los SVG V6 de `public/brand/` byte por byte. Usa Node 24 con `npm ci`, `npm run check`, `npm run build` y `npm run smoke`.
