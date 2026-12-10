# Password Generator (`password-generator`)

Generador criptográficamente seguro de contraseñas aleatorias basado en `crypto.getRandomValues` con muestreo por rechazo (sin sesgo de módulo).

## Qué hace esta feature
- Genera entre 1 y 20 contraseñas simultáneas de 8 a 64 caracteres (hasta 128 por lógica).
- Permite activar o desactivar mayúsculas, minúsculas, dígitos, símbolos y exclusión de caracteres visualmente ambiguos (`0, O, o, 1, l, I`).
- Garantiza al menos un carácter de cada conjunto habilitado y aplica barajado Fisher-Yates seguro.
- Calcula la entropía teórica en bits y clasifica la fortaleza (`Débil`, `Moderada`, `Fuerte`, `Muy fuerte`).

## Archivos de la slice
- `password-generator.definition.ts`: definición y manifiesto lazy.
- `password-generator.logic.ts`: generación CSPRNG, garantía de conjuntos y cálculo de entropía.
- `password-generator.component.{ts,html,scss}`: controles reactivos, listado con copia individual y copia masiva (`atrCopyButton`).
- `password-generator.spec.ts`: pruebas de longitud, cobertura de conjuntos, exclusión de ambiguos y validación de error sin conjuntos.

## Limitaciones reales
- Las contraseñas se generan únicamente en memoria volátil del navegador y no se persisten ni sincronizan.
