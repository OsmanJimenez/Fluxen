# URL Cleaner (`url-cleaner`)

Elimina parámetros de rastreo (utm_*, fbclid, gclid, msclkid, ref, mc_cid) preservando el resto de la URL.

## Arquitectura
- `url-cleaner.logic.ts`: función pura `cleanTrackingUrl` 100% local.
- `url-cleaner.component.{ts,html,scss}`: editor interactivo entrada/salida con Angular Signals y Atralume.
- `url-cleaner.spec.ts`: prueba semántica determinista.
