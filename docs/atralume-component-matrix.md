# Matriz de Componentes de Atralume (`@osmanjimenez/atralume@0.2.5`)

Auditoría realizada contra el paquete instalado `@osmanjimenez/atralume@0.2.5` (63 entrypoints públicos) y el repositorio local `../Atralume`.

| Necesidad Candidata (Sección 5.3) | Estado en Atralume 0.2.5 | Entrypoint / Estrategia en Fluxen |
|---|---|---|
| Command Palette / Search Dialog | **DISPONIBLE** | `@osmanjimenez/atralume/command-palette` + `@osmanjimenez/atralume/dialog` |
| File Dropzone / File Picker | **DISPONIBLE** | `@osmanjimenez/atralume/file-upload` + wrapper de dominio `FilePickerComponent` |
| Image Preview / Gallery | **DISPONIBLE** | `@osmanjimenez/atralume/image-preview`, `image-gallery`, `image` |
| Empty State | **DISPONIBLE** | `@osmanjimenez/atralume/empty-state` |
| Keyboard Shortcut | **DISPONIBLE** | `@osmanjimenez/atralume/kbd` |
| Progress Tracker | **DISPONIBLE** | `@osmanjimenez/atralume/progress` |
| Workflow Stepper | **DISPONIBLE** | `@osmanjimenez/atralume/stepper` |
| Tabs / Content Switcher | **DISPONIBLE** | `@osmanjimenez/atralume/tabs`, `content-switcher` |
| Data Table / Tree / List / Grid | **DISPONIBLE** | `@osmanjimenez/atralume/table`, `tree`, `list`, `grid` |
| Side Navigation / Action Bar | **DISPONIBLE** | `@osmanjimenez/atralume/side-navigation`, `action-bar`, `navigation-bar` |
| Form Controls (Input, Textarea, Select, Slider, Switch, Checkbox, Radio, Chip) | **DISPONIBLE** | Entrypoints individuales de Atralume |
| Copy Button / Badge / Status / Tooltip / Snackbar | **DISPONIBLE** | `copy-button`, `badge`, `status`, `tooltip`, `snackbar` |
| Image Comparison Slider / Cropper | **DOMINIO FLUXEN** | Compuesto sobre tokens Atralume en `ImageStudioPreviewComponent` |
| PDF Page Thumbnail & Reorder Grid | **DOMINIO FLUXEN** | Compuesto sobre Atralume + `pdfjs-dist` en `PdfOrganizerPreviewComponent` |
| Audio Waveform / Timeline Range | **DOMINIO FLUXEN** | Canvas Web Audio sobre tokens Atralume en `MediaPreviewComponent` |
| Code/Diff/JSON Viewer | **COMPOSICIÓN** | Compuesto sobre tokens Atralume y tipografía monoespaciada `--fx-font-mono` |
| Business Doc Preview / Color & Gradient Editor | **DOMINIO FLUXEN** | Compuesto sobre controles y tokens Atralume |

## Política de Gobierno
- Fluxen consume `@osmanjimenez/atralume@0.2.5` exclusivamente a través de sus entrypoints públicos.
- No se modifican archivos en `node_modules` ni se publican versiones de Atralume sin autorización explícita (conforme a `Atralume/AGENTS.md` §1).
