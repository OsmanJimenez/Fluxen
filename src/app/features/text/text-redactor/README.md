# Text Redactor (`text-redactor`)

Enmascara automáticamente correos electrónicos, tarjetas de 13–16 dígitos, teléfonos y direcciones IPv4 en texto plano antes de compartir registros o capturas.

## Archivos de la slice
- `text-redactor.definition.ts`, `text-redactor.logic.ts`, `text-redactor.component.{ts,html,scss}`, `text-redactor.spec.ts`.

## Limitaciones reales
- La detección está basada en patrones regex; revisa manualmente nombres propios o datos contextuales antes de publicar.
