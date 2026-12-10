import { ToolParameter } from '../models/tool.model';

export const PDF_SESSION_TOOL_IDS = new Set<string>([
  'pdf-viewer',
  'pdf-presentation',
  'pdf-screenshot',
]);

export const BLOCKED_TOOL_IDS = new Set<string>([
  'pdf-protect',
  'pdf-unlock',
  'pdf-change-password',
  'pdf-restrict',
  'gif-maker',
  'gif-frames',
  'gif-maker-media',
  'video-to-gif',
  'pdf-redact',
  'pdf-delete-blank',
]);

export const BLOCKED_REASON: Readonly<Record<string, string>> = {
  'pdf-protect': 'El cifrado estándar AES-256 de PDF requiere un motor WASM dedicado (qpdf) no empaquetado. Usa «Encrypt File» para cifrado local real AES-256-GCM.',
  'pdf-unlock': 'El descifrado de PDF protegidos con contraseña requiere un motor WASM dedicado (qpdf) no empaquetado.',
  'pdf-change-password': 'Modificar contraseñas de PDF requiere soporte nativo de cifrado PDF (qpdf WASM).',
  'pdf-restrict': 'Aplicar permisos criptográficos PDF requiere soporte nativo de cifrado PDF (qpdf WASM).',
  'gif-maker': 'La codificación de GIF animado multipágina requiere un codificador GIF dedicado no instalado en este bundle.',
  'gif-frames': 'La extracción de fotogramas de GIF animado requiere un demuxer GIF dedicado no instalado en este bundle.',
  'gif-maker-media': 'La codificación de GIF animado desde video requiere un codificador GIF dedicado.',
  'video-to-gif': 'La conversión de video a GIF animado requiere un codificador GIF dedicado.',
  'pdf-redact': 'La censura irreversible de PDF requiere rasterización selectiva por coordenadas interactivas aún en desarrollo.',
  'pdf-delete-blank': 'La detección automática de páginas en blanco requiere análisis completo de píxeles por página en worker dedicado.',
};

export const TOOL_PARAMETER_SCHEMAS: Readonly<Record<string, readonly ToolParameter[]>> = {
  'image-crop': [
    { key: 'cropX', label: 'Inicio X (%)', type: 'range', defaultValue: 10, min: 0, max: 85, step: 1, unit: '%' },
    { key: 'cropY', label: 'Inicio Y (%)', type: 'range', defaultValue: 10, min: 0, max: 85, step: 1, unit: '%' },
    { key: 'cropWidth', label: 'Ancho de recorte (%)', type: 'range', defaultValue: 80, min: 10, max: 100, step: 1, unit: '%' },
    { key: 'cropHeight', label: 'Alto de recorte (%)', type: 'range', defaultValue: 80, min: 10, max: 100, step: 1, unit: '%' },
  ],
  'batch-crop': [
    { key: 'cropX', label: 'Inicio X (%)', type: 'range', defaultValue: 10, min: 0, max: 85, step: 1, unit: '%' },
    { key: 'cropY', label: 'Inicio Y (%)', type: 'range', defaultValue: 10, min: 0, max: 85, step: 1, unit: '%' },
    { key: 'cropWidth', label: 'Ancho (%)', type: 'range', defaultValue: 80, min: 10, max: 100, step: 1, unit: '%' },
    { key: 'cropHeight', label: 'Alto (%)', type: 'range', defaultValue: 80, min: 10, max: 100, step: 1, unit: '%' },
  ],
  'image-rotate': [
    { key: 'angle', label: 'Ángulo de rotación', type: 'select', defaultValue: '90', options: [{ value: '90', label: '90° derecha' }, { value: '180', label: '180°' }, { value: '270', label: '90° izquierda (270°)' }] },
  ],
  'batch-rotate': [
    { key: 'angle', label: 'Ángulo de rotación', type: 'select', defaultValue: '90', options: [{ value: '90', label: '90° derecha' }, { value: '180', label: '180°' }, { value: '270', label: '90° izquierda' }] },
  ],
  'image-flip': [
    { key: 'direction', label: 'Eje de volteo', type: 'select', defaultValue: 'horizontal', options: [{ value: 'horizontal', label: 'Horizontal (espejo)' }, { value: 'vertical', label: 'Vertical (invertir)' }] },
  ],
  'blur-image': [
    { key: 'radius', label: 'Intensidad de desenfoque (pasadas)', type: 'range', defaultValue: 3, min: 1, max: 6, step: 1 },
  ],
  'image-pixelate': [
    { key: 'pixelSize', label: 'Tamaño del bloque (px)', type: 'range', defaultValue: 12, min: 2, max: 48, step: 2, unit: 'px' },
  ],
  'pixel-art-maker': [
    { key: 'pixelSize', label: 'Tamaño de píxel (px)', type: 'range', defaultValue: 10, min: 2, max: 40, step: 2, unit: 'px' },
  ],
  'image-redact': [
    { key: 'pixelSize', label: 'Intensidad de censura irreversible', type: 'range', defaultValue: 18, min: 8, max: 64, step: 2, unit: 'px' },
  ],
  'posterize-image': [
    { key: 'levels', label: 'Niveles de color', type: 'range', defaultValue: 4, min: 2, max: 16, step: 1 },
  ],
  'threshold-image': [
    { key: 'threshold', label: 'Umbral blanco/negro', type: 'range', defaultValue: 128, min: 10, max: 245, step: 5 },
  ],
  'solarize-image': [
    { key: 'threshold', label: 'Umbral de solarización', type: 'range', defaultValue: 128, min: 20, max: 240, step: 5 },
  ],
  'gamma-correction': [
    { key: 'gamma', label: 'Valor Gamma', type: 'range', defaultValue: 1.4, min: 0.3, max: 3, step: 0.1 },
  ],
  'hue-shift': [
    { key: 'degrees', label: 'Rotación de tono (°)', type: 'range', defaultValue: 90, min: 0, max: 360, step: 5, unit: '°' },
  ],
  'vignette-effect': [
    { key: 'intensity', label: 'Intensidad de viñeta', type: 'range', defaultValue: 65, min: 10, max: 100, step: 5, unit: '%' },
  ],
  'film-grain': [
    { key: 'intensity', label: 'Grano fotográfico', type: 'range', defaultValue: 32, min: 5, max: 90, step: 5 },
  ],
  'remove-white-background': [
    { key: 'tolerance', label: 'Tolerancia al blanco', type: 'range', defaultValue: 38, min: 5, max: 140, step: 5 },
  ],
  'remove-background': [
    { key: 'tolerance', label: 'Tolerancia de color de fondo', type: 'range', defaultValue: 40, min: 5, max: 150, step: 5 },
  ],
  'green-screen-remover': [
    { key: 'tolerance', label: 'Tolerancia chroma verde', type: 'range', defaultValue: 45, min: 10, max: 140, step: 5 },
  ],
  'image-watermark': [
    { key: 'text', label: 'Texto de marca de agua', type: 'text', defaultValue: 'FLUXEN' },
    { key: 'opacity', label: 'Opacidad (%)', type: 'range', defaultValue: 45, min: 10, max: 100, step: 5, unit: '%' },
  ],
  'add-text-to-image': [
    { key: 'text', label: 'Texto a insertar', type: 'text', defaultValue: 'Fluxen Studio' },
  ],
  'meme-generator': [
    { key: 'text', label: 'Texto superior del meme', type: 'text', defaultValue: 'CUANDO PROCESAS 100% LOCAL' },
  ],
  'image-border': [
    { key: 'borderWidth', label: 'Grosor del borde (px)', type: 'range', defaultValue: 20, min: 2, max: 100, step: 2, unit: 'px' },
    { key: 'borderColor', label: 'Color del borde', type: 'text', defaultValue: '#ffffff' },
  ],
  'rounded-corners': [
    { key: 'radius', label: 'Radio de esquinas (px)', type: 'range', defaultValue: 32, min: 4, max: 180, step: 4, unit: 'px' },
  ],
  'image-split': [
    { key: 'rows', label: 'Filas', type: 'number', defaultValue: 2, min: 1, max: 6 },
    { key: 'columns', label: 'Columnas', type: 'number', defaultValue: 2, min: 1, max: 6 },
  ],
  'image-to-ico': [
    { key: 'size', label: 'Tamaño del icono (px)', type: 'select', defaultValue: '64', options: [{ value: '32', label: '32×32' }, { value: '64', label: '64×64' }, { value: '128', label: '128×128' }, { value: '256', label: '256×256' }] },
  ],
  'pdf-watermark': [
    { key: 'text', label: 'Texto de marca de agua', type: 'text', defaultValue: 'CONFIDENCIAL' },
  ],
  'pdf-bates': [
    { key: 'prefix', label: 'Prefijo Bates', type: 'text', defaultValue: 'EXP-' },
  ],
  'pdf-delete-pages': [
    { key: 'pageRange', label: 'Páginas a eliminar (ej. 1,3-4)', type: 'text', defaultValue: '1' },
  ],
  'pdf-extract-odd-even': [
    { key: 'parity', label: 'Páginas a conservar', type: 'select', defaultValue: 'odd', options: [{ value: 'odd', label: 'Impares (1, 3, 5...)' }, { value: 'even', label: 'Pares (2, 4, 6...)' }] },
  ],
  'pdf-crop': [
    { key: 'cropMarginPt', label: 'Recorte por borde (pt)', type: 'range', defaultValue: 36, min: 6, max: 120, step: 6, unit: 'pt' },
  ],
  'pdf-margins': [
    { key: 'marginPt', label: 'Margen adicional (pt)', type: 'range', defaultValue: 36, min: 6, max: 120, step: 6, unit: 'pt' },
  ],
  'pdf-resize': [
    { key: 'scale', label: 'Escala de página', type: 'range', defaultValue: 0.85, min: 0.4, max: 2, step: 0.05 },
  ],
  'pdf-to-png': [
    { key: 'scale', label: 'Resolución / Escala (sin pérdida PNG)', type: 'range', defaultValue: 1.5, min: 0.5, max: 3, step: 0.25, unit: 'x' },
  ],
  'pdf-to-jpg': [
    { key: 'scale', label: 'Resolución / Escala', type: 'range', defaultValue: 1.5, min: 0.5, max: 3, step: 0.25, unit: 'x' },
    { key: 'quality', label: 'Calidad JPEG', type: 'range', defaultValue: 88, min: 15, max: 100, step: 1, unit: '%' },
    {
      key: 'backgroundColor',
      label: 'Color de fondo (JPEG sin transparencia)',
      type: 'select',
      defaultValue: '#ffffff',
      options: [
        { value: '#ffffff', label: 'Blanco (#FFFFFF)' },
        { value: '#f8fafc', label: 'Gris claro (#F8FAFC)' },
        { value: '#000000', label: 'Negro (#000000)' },
      ],
    },
  ],
  'pdf-to-webp': [
    { key: 'scale', label: 'Resolución / Escala', type: 'range', defaultValue: 1.5, min: 0.5, max: 3, step: 0.25, unit: 'x' },
    { key: 'quality', label: 'Calidad WebP', type: 'range', defaultValue: 85, min: 15, max: 100, step: 1, unit: '%' },
  ],
  'encrypt-file': [
    { key: 'password', label: 'Contraseña AES-256-GCM', type: 'text', defaultValue: '' },
  ],
  'decrypt-file': [
    { key: 'password', label: 'Contraseña para descifrar', type: 'text', defaultValue: '' },
  ],
  'batch-rename': [
    { key: 'prefix', label: 'Prefijo de renombrado', type: 'text', defaultValue: 'fluxen-' },
  ],
  'audio-volume': [
    { key: 'gain', label: 'Volumen (%)', type: 'range', defaultValue: 150, min: 10, max: 300, step: 10, unit: '%' },
  ],
  'audio-fade': [
    { key: 'fadeSeconds', label: 'Duración de fade (s)', type: 'range', defaultValue: 2, min: 0.5, max: 10, step: 0.5, unit: 's' },
  ],
  'audio-speed': [
    { key: 'rate', label: 'Velocidad (x)', type: 'range', defaultValue: 1.25, min: 0.5, max: 2, step: 0.05, unit: 'x' },
  ],
};
