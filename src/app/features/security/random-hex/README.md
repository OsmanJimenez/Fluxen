# Random Hex Generator (`random-hex`)

Generador local de cadenas hexadecimales aleatorias usando `crypto.getRandomValues`.

## Qué hace esta feature
- Genera entre 1 y 20 cadenas hexadecimales con longitud configurable en bytes (4–128 bytes en UI, hasta 256 bytes por lógica).
- Soporta tres estilos de salida: continuo (`a1b2...`), con prefijo `0x` (`0xa1b2...`) y separado por dos puntos (`a1:b2:...`), en minúsculas o mayúsculas.
- Muestra el conteo exacto de dígitos hexadecimales y bits de entropía, con copia individual y masiva.

## Archivos de la slice
- `random-hex.definition.ts`: definición y manifiesto lazy.
- `random-hex.logic.ts`: formateo por estilo y generación CSPRNG por lotes.
- `random-hex.component.{ts,html,scss}`: controles de bytes/cantidad/estilo y lista de salida.
- `random-hex.spec.ts`: pruebas de formateo (`plain`, `prefixed`, `colon`) y longitud exacta de lotes.

## Limitaciones reales
- Las cadenas se generan en memoria volátil y no se guardan en historial local.
