# Compatibilidad de Navegadores y Criterios de Aceptación

## Matriz de Compatibilidad
- **Núcleo Universal (Desarrollo, Texto, Calculadoras, Diseño, Datos, Negocios, QR/Barcode, Criptografía Web Crypto, Imágenes Canvas, PDF-lib/PDF.js, ZIP):** Compatible con Chrome/Edge 110+, Firefox 115+, Safari 16.4+ (escritorio y móvil). No requiere `SharedArrayBuffer` ni cabeceras COOP/COEP.
- **Video WebCodecs (`mediabunny`):** Requiere `VideoEncoder`/`VideoDecoder` (Chrome/Edge 94+, Safari 16.4+, Firefox 130+). Detección dinámica en `BrowserCapabilitiesService`.
- **Grabación Multimedia (`media-capture`):** Requiere `navigator.mediaDevices` y permisos explícitos del usuario en contexto seguro (HTTPS / localhost).
- **Escáner QR (`qr-scanner`):** Usa `BarcodeDetector` nativo cuando está disponible o entrada de imagen alternativa.

## Criterios de Aceptación (DoD Individual)
Cada herramienta en `ToolRegistryService` se considera verificada cuando:
1. Posee identificador estable, categoría, palabras clave y ruta `/tool/:id`.
2. Se localiza mediante búsqueda instantánea y Command Palette (`Ctrl+K`).
3. Ejecuta su operación real localmente con validación de entradas y manejo de errores.
4. Ofrece previsualización en vivo y exportación/copiado de resultados usando Atralume.
5. Cuenta con cobertura de pruebas automatizadas en Vitest sin romper las 16 pruebas de línea base.
