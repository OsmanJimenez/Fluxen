# Passphrase Generator (`passphrase-generator`)

Generador local de frases de contraseña memorables estilo Diceware con selección uniforme mediante `crypto.getRandomValues`.

## Qué hace esta feature
- Utiliza un diccionario curado de 256 palabras únicas y fáciles de escribir (`8.0 bits` de entropía exactos por palabra).
- Permite elegir entre 3 y 12 palabras, separador (`-`, `_`, `.`, espacio o vacío), capitalización automática y sufijo numérico opcional de 3 dígitos (`+9.8 bits`).
- Calcula la entropía total en bits y genera hasta 15 candidatos por lote con copia individual o masiva.

## Archivos de la slice
- `passphrase-generator.definition.ts`: definición y manifiesto lazy.
- `passphrase-generator.logic.ts`: diccionario de 256 palabras, generación CSPRNG y cálculo de entropía.
- `passphrase-generator.component.{ts,html,scss}`: controles de configuración y lista de frases con `atrCopyButton`.
- `passphrase-generator.spec.ts`: verifica unicidad del diccionario, estructura de segmentos, capitalización, sufijo numérico y entropía.

## Limitaciones reales
- Usa un diccionario compacto de 256 palabras en inglés para mantener el bundle liviano; para máxima seguridad se recomiendan al menos 6–8 palabras.
