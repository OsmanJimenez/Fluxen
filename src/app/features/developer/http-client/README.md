# HTTP Client (`http-client`)

## Propósito
HTTP Client Send GET, POST, PUT, PATCH and DELETE requests from your browser

## Ficha técnica
- **ID:** `http-client`
- **Dominio:** `developer`
- **Ruta:** `/#/tool/http-client`
- **Arquetipo:** `http-client`
- **Estado:** Disponible (100 % local)
- **Fidelidad:** `lossless`
- **Formatos de entrada:** `text`
- **Formatos de salida:** `text`
- **Procesamiento offline:** No (requiere conexión externa iniciada por el usuario)

## Funcionamiento y parámetros
- Sin parámetros obligatorios adicionales (opera directamente sobre la entrada proporcionada).

## Estructura de la feature
- `http-client.definition.ts` — Metadatos, contrato `FeatureManifest` y carga diferida.
- `http-client.component.ts` — Interfaz standalone Angular con `@osmanjimenez/atralume`.
- `README.md` — Documentación de la feature.

## Privacidad y limitaciones
- Esta herramienta realiza solicitudes HTTP directas desde tu navegador respetando CORS.
