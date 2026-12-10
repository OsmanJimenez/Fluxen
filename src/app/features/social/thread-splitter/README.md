# Thread Splitter (`thread-splitter`)

Divide textos extensos en hilos numerados listos para publicar en X/Twitter, Bluesky, Threads o Mastodon.

## Qué hace esta feature
- Ofrece presets de límite (`280`, `300`, `500`) o un límite personalizado entre 40 y 2 000 caracteres.
- Respeta párrafos y límites de palabra para evitar cortar palabras a la mitad, reservando espacio para el sufijo de numeración (`(1/N)`, `1/N` o sin numerar).
- Permite copiar cada post individualmente o el hilo completo separado por divisores.

## Archivos de la slice
- `thread-splitter.definition.ts`: definición y manifiesto lazy.
- `thread-splitter.logic.ts`: algoritmo de particionado por párrafos/palabras y numeración.
- `thread-splitter.component.{ts,html,scss}`: presets, editor y tarjetas individuales con `atrCopyButton`.
- `thread-splitter.spec.ts`: valida que ningún post supere el límite configurado y que la numeración sea exacta.

## Limitaciones reales
- Las palabras individuales más largas que el límite del chunk se dividen en segmentos consecutivos para garantizar el cumplimiento estricto del tope.
