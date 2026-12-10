# World Clock (`world-clock`)

Reloj mundial en tiempo real para las principales zonas horarias IANA usando `Intl.DateTimeFormat`.

## Arquitectura
- `world-clock.logic.ts`: snapshot de ciudades y formateo IANA.
- `world-clock.component.{ts,html,scss}`: actualización cada segundo con limpieza automática en `ngOnDestroy`.
- `world-clock.spec.ts`: prueba determinista del snapshot horario.
