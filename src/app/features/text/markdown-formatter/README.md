# Markdown Formatter (`markdown-formatter`)

Normaliza encabezados ATX (`# Título`), unifica viñetas `*`/`+` a `-`, limpia espacios finales y colapsa saltos de línea excesivos.

## Archivos de la slice
- `markdown-formatter.definition.ts`, `markdown-formatter.logic.ts`, `markdown-formatter.component.{ts,html,scss}`, `markdown-formatter.spec.ts`.

## Limitaciones reales
- Formateo estructural rápido; no reformatea tablas ni bloques de código internos.
