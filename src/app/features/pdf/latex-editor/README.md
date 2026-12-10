# LaTeX Editor (`latex-editor`)

> **Estado: BLOCKED** — Limitación técnica documentada.

## Motivo real del bloqueo
- Compilar documentos LaTeX reales a PDF 100 % en el navegador requiere distribuir un motor TeX Live compilado a WebAssembly (SwiftLaTeX / BusyTeX, superior a 150 MB de paquetes TeX) que no está incluido en `package.json` ni compatible con los límites de GitHub Pages sin servidor auxiliar.
- Siguiendo la política de honestidad de Fluxen, esta herramienta informa claramente la limitación en lugar de simular resultados.

## Archivos de la slice
- `latex-editor.definition.ts`, `latex-editor.logic.ts`, `latex-editor.component.{ts,html,scss}`, `latex-editor.spec.ts`.
