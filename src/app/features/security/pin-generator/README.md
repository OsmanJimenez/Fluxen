# PIN Generator (`pin-generator`)

Generador local de códigos PIN numéricos aleatorios mediante `crypto.getRandomValues`.

## Qué hace esta feature
- Genera entre 1 y 25 PINs de 4 a 16 dígitos.
- Permite evitar dígitos repetidos consecutivos (`11`, `77`) y secuencias triviales ascendentes o descendentes de 3+ dígitos (`123`, `987`).
- Muestra la entropía teórica equivalente en bits y permite copiar cada PIN individual o el lote completo.

## Archivos de la slice
- `pin-generator.definition.ts`: definición y manifiesto lazy.
- `pin-generator.logic.ts`: generación CSPRNG y detección de secuencias triviales.
- `pin-generator.component.{ts,html,scss}`: controles de longitud/cantidad/filtros y cuadrícula de PINs.
- `pin-generator.spec.ts`: pruebas de formato numérico, ausencia de repeticiones consecutivas y detección de secuencias.

## Limitaciones reales
- Filtrar repeticiones o secuencias reduce ligeramente el espacio total de combinaciones respecto a la entropía teórica `digits * log2(10)`.
