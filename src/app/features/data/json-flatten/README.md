# JSON Flatten (`json-flatten`)

Aplana objetos y arreglos JSON anidados a claves de ruta separadas por punto (`user.address.city`) o separador personalizado.

## Archivos de la slice
- `json-flatten.definition.ts`, `json-flatten.logic.ts`, `json-flatten.component.{ts,html,scss}`, `json-flatten.spec.ts`.

## Limitaciones reales
- Preserva objetos `{}` y arreglos `[]` vacíos como hojas.
