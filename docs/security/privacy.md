# Seguridad y Privacidad — Fluxen

## 1. Garantía arquitectónica de privacidad

- **Content Security Policy estricta** en `src/index.html`: `connect-src 'self' blob:; form-action 'none'; object-src 'none'; frame-src 'none';`. El navegador bloquea a nivel de plataforma cualquier intento de exfiltración a orígenes externos.
- **Sin backend, sin analítica, sin cookies de seguimiento, sin cuentas.**
- **Pruebas automatizadas de red cero:** `src/app/engines/engines-integration.spec.ts` verifica que los motores no invocan `fetch`.
- **Ciclo de vida de memoria:** `ProcessingOrchestratorService` revoca automáticamente todos los `Object URLs` al limpiar o cambiar de herramienta.

## 2. Controles ante archivos no confiables

- **Detección por firma binaria (`file-magic.ts`):** Identifica el formato real mediante magic bytes y alerta al usuario cuando la extensión declarada no coincide con el contenido real.
- **Protección Zip-Slip (`isSafeArchivePath`):** Durante la extracción ZIP se rechazan rutas absolutas y segmentos `..`.
- **Protección contra bombas de descompresión:** Límite explícito de 500 archivos y 512 MB descomprimidos por operación en `ZipJsEngine`.
- **Sin ejecución de macros ni contenido activo:** Los documentos Office se analizan únicamente como XML de datos vía `DOMParser`, sin ejecutar VBA ni scripts.
- **Archivos originales intactos:** Fluxen nunca modifica ni sobrescribe los archivos originales del disco del usuario.

