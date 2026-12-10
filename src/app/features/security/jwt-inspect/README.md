# Token Inspector (`jwt-inspect`)

Inspector local de tokens JWT (JSON Web Tokens) que decodifica el encabezado y los claims UTF-8 sin enviar el token a ningún servidor.

## Qué hace esta feature
- Acepta tokens crudos o con prefijo `Bearer `.
- Decodifica los segmentos Base64URL (`header` y `payload`) preservando caracteres UTF-8.
- Evalúa la vigencia temporal (`iat`, `nbf`, `exp`) y muestra badges explícitos (`Vigente en tiempo`, `Expirado`, `Aún no vigente`, `Sin claim exp`).
- Permite copiar el `header`, el `payload` o el segmento de firma por separado.

## Archivos de la slice
- `jwt-inspect.definition.ts`: definición y manifiesto lazy.
- `jwt-inspect.logic.ts`: decodificador Base64URL UTF-8 y evaluador de claims temporales.
- `jwt-inspect.component.{ts,html,scss}`: editor de entrada, tarjetas de fechas ISO/epoch y paneles de salida con `atrCopyButton`.
- `jwt-inspect.spec.ts`: pruebas de decodificación UTF-8, prefijo `Bearer`, expiración y rechazo de tokens malformados.

## Limitaciones reales
- No verifica la firma criptográfica del JWT porque no recibe ni almacena claves secretas/públicas JWKS; lo advierte explícitamente en la interfaz.
