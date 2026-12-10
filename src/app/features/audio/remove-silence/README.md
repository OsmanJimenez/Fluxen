# Remove Silence (`remove-silence`)

Elimina silencios y pausas cuya amplitud pico en ventanas de 20 ms esté por debajo del umbral configurable (`-60` a `-15 dBFS`).

## Archivos de la slice
- `remove-silence.definition.ts`, `remove-silence.logic.ts`, `remove-silence.component.{ts,html,scss}`, `remove-silence.spec.ts`.

## Limitaciones reales
- Si todo el archivo queda bajo el umbral elegido, informa el error en lugar de generar un WAV vacío.
