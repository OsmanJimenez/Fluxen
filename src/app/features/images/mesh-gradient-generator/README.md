# Mesh Gradient Generator (`mesh-gradient-generator`)

Generador de gradientes suaves tipo malla (*mesh gradients*) multicapa con exportación tanto en CSS puro como en imagen PNG de alta resolución (`1920×1080` o personalizada).

## Funcionalidad real

- **4 nodos radiales configurables:** personaliza color base, color de cada nodo y mezcla sus coordenadas aleatoriamente.
- **Doble exportación:** copia el CSS `background: radial-gradient(...), ...;` o descarga un fondo PNG rasterizado en Canvas.

## Estructura del Vertical Slice

- `mesh-gradient-generator.definition.ts` — Registro y carga diferida.
- `mesh-gradient-generator.logic.ts` — `DEFAULT_MESH_NODES`, `buildMeshCssValue`, `buildMeshCssCode` y `renderMeshPng`.
- `mesh-gradient-generator.component.ts` / `.html` / `.scss` — Estudio visual de gradientes de malla.
- `mesh-gradient-generator.spec.ts` — Pruebas de generación CSS multicapa.

## Limitaciones reales

- Simula la malla mediante superposición de gradientes radiales suaves en Canvas y CSS (sin shaders WebGL).
