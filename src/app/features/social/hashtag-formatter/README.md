# Hashtag Formatter (`hashtag-formatter`)

Convierte listas de palabras o frases en hashtags limpios y únicos en formato `#CamelCase`, `#minusculas` o `#MAYUSCULAS`.

## Qué hace esta feature
- Acepta términos separados por comas, punto y coma o saltos de línea, limpiando signos de puntuación y `#` redundantes.
- Ofrece `#CamelCase` por defecto para mejorar la lectura en lectores de pantalla (WCAG).
- Permite eliminar tildes, deduplicar hashtags repetidos (ignorando mayúsculas) y limitar la cantidad máxima (hasta 30, límite de Instagram).

## Archivos de la slice
- `hashtag-formatter.definition.ts`: definición y manifiesto lazy.
- `hashtag-formatter.logic.ts`: normalización Unicode, transformación de caja y deduplicación.
- `hashtag-formatter.component.{ts,html,scss}`: controles de estilo, contador de duplicados omitidos y copia rápida.
- `hashtag-formatter.spec.ts`: pruebas de conversión `#CamelCase`, eliminación de tildes y conteo de duplicados.

## Limitaciones reales
- Los caracteres no alfanuméricos se eliminan para evitar hashtags rotos en redes sociales.
