# Calculadora de DPI / PPI y Tamaño de Impresión (`dpi-calculator`)

## Propósito
Calcula la densidad de píxeles por pulgada (**PPI**), el tamaño físico del píxel (**dot pitch** en mm), los megapíxeles y el tamaño físico de impresión equivalente a **300 DPI**, **150 DPI** y **72 DPI**.

## Controles e interfaz implementados
- **Presets de dispositivos:** Monitor 27" QHD, Monitor 27" 4K, Móvil 6.1" y Laptop 14.2".
- **Ancho (px), Alto (px) y Diagonal física (pulgadas):** Entradas numéricas validadas en tiempo real.
- **Panel de métricas:** PPI exacto, clasificación de densidad (Retina / Ultra Retina / HD), dot pitch en mm y tabla de dimensiones físicas de impresión en centímetros con copia rápida.

## Archivos de la feature
- `dpi-calculator.definition.ts` — Metadatos y carga diferida.
- `dpi-calculator.logic.ts` — Función pura `calculateDpiMetrics()`.
- `dpi-calculator.component.ts` / `.html` / `.scss` — Interfaz standalone separada.
- `dpi-calculator.spec.ts` — Pruebas semánticas sobre PPI, impresión a 300 DPI y validación de entradas inválidas.
- `README.md` — Esta documentación.
