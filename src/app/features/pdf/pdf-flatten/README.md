# Flatten PDF Form (`pdf-flatten`)

Aplana campos de formulario AcroForm en contenido estático no editable usando `@cantoo/pdf-lib`.

## Qué hace esta feature
- Detecta todos los campos AcroForm del documento, ejecuta `form.flatten()` y reporta la cantidad real de campos aplanados.

## Archivos de la slice
- `pdf-flatten.definition.ts`, `pdf-flatten.logic.ts`, `pdf-flatten.component.{ts,html,scss}`, `pdf-flatten.spec.ts`.

## Limitaciones reales
- Formularios propietarios XFA dinámicos (LiveCycle) no son soportados por `pdf-lib`.
