import { Injectable } from '@angular/core';
import { FileCategory } from '../models/format.model';
import { ToolDefinition } from '../models/tool.model';
import { UNIVERSAL_EXTENDED_TOOLS } from './universal-catalog.data';

export interface CategoryMeta {
  readonly id: FileCategory;
  readonly label: string;
  readonly icon: string;
  readonly color: string;
  readonly description: string;
}

export interface ConversionShortcut {
  readonly id: string;
  readonly label: string;
  readonly targetToolId: string;
  readonly presetParams: Readonly<Record<string, unknown>>;
  readonly keywords: readonly string[];
}

export const FLUXEN_CATEGORIES: readonly CategoryMeta[] = [
  { id: 'pdf', label: 'PDF', icon: 'fx-pdf', color: '#dc2626', description: 'Unir, organizar, dividir, rotar, firmar y convertir documentos PDF.' },
  { id: 'images', label: 'Imágenes', icon: 'fx-image', color: '#0284c7', description: 'Conversión universal, compresión, filtros, recorte, EXIF y mockups.' },
  { id: 'developer', label: 'Desarrollo', icon: 'fx-dev', color: '#4f46e5', description: 'JSON, YAML, XML, SQL, Regex, Diff, JWT, redes IP y playgrounds.' },
  { id: 'text', label: 'Texto', icon: 'fx-text', color: '#0891b2', description: 'Markdown, limpieza, contadores, extractores y estilos tipográficos.' },
  { id: 'utilities', label: 'Utilidades', icon: 'fx-calculator', color: '#475569', description: 'Calculadoras científicas, financieras, unidades, fechas, QR y barras.' },
  { id: 'data', label: 'Datos', icon: 'fx-data', color: '#059669', description: 'CSV Studio, JSON Studio, análisis estadístico, limpieza y SQL.' },
  { id: 'design', label: 'Diseño', icon: 'fx-design', color: '#e11d48', description: 'Color, contraste WCAG, paletas, gradientes, sombras CSS y SVG.' },
  { id: 'business', label: 'Negocios', icon: 'fx-business', color: '#0f766e', description: 'Facturas, cotizaciones, recibos PDF y métricas financieras/marketing.' },
  { id: 'social', label: 'Redes Sociales', icon: 'fx-social', color: '#9333ea', description: 'Formatos multiplataforma, OG images, captions, hashtags e hilos.' },
  { id: 'security', label: 'Seguridad', icon: 'fx-security', color: '#b91c1c', description: 'Cifrado AES-GCM, contraseñas CSPRNG, TOTP, JWT y claves RSA/ECDSA.' },
  { id: 'office', label: 'Office', icon: 'fx-office', color: '#2563eb', description: 'Reconstrucción estructural local de Word, PowerPoint y Excel a PDF.' },
  { id: 'video', label: 'Video', icon: 'fx-video', color: '#7c3aed', description: 'Conversión, recorte, fotogramas y compresión acelerada por WebCodecs.' },
  { id: 'audio', label: 'Audio', icon: 'fx-audio', color: '#db2777', description: 'Edición DSP local, normalización, recorte, extracción y sintetizadores.' },
  { id: 'archives', label: 'Comprimidos', icon: 'fx-archive', color: '#d97706', description: 'Empaquetado, exploración selectiva segura de ZIP y comparación.' },
];

export const CONVERSION_SHORTCUTS: readonly ConversionShortcut[] = [
  {
    id: 'png-to-jpg',
    label: 'PNG a JPG',
    targetToolId: 'image-convert',
    presetParams: { targetFormat: 'jpg', quality: 88 },
    keywords: ['png', 'jpg', 'jpeg', 'png a jpg', 'convertir'],
  },
  {
    id: 'jpg-to-png',
    label: 'JPG a PNG',
    targetToolId: 'image-convert',
    presetParams: { targetFormat: 'png', quality: 100 },
    keywords: ['jpg', 'jpeg', 'png', 'jpg a png', 'sin perdida'],
  },
  {
    id: 'image-to-webp',
    label: 'JPG / PNG a WebP',
    targetToolId: 'image-convert',
    presetParams: { targetFormat: 'webp', quality: 82 },
    keywords: ['webp', 'jpg a webp', 'png a webp', 'optimizar'],
  },
  {
    id: 'webp-to-png',
    label: 'WebP a PNG',
    targetToolId: 'image-convert',
    presetParams: { targetFormat: 'png', quality: 100 },
    keywords: ['webp', 'png', 'webp a png'],
  },
  {
    id: 'webp-to-jpg',
    label: 'WebP a JPG',
    targetToolId: 'image-convert',
    presetParams: { targetFormat: 'jpg', quality: 88 },
    keywords: ['webp', 'jpg', 'webp a jpg'],
  },
];

const TOOLS: readonly ToolDefinition[] = [
  // --- IMAGES (Consolidated Universal Converter + Compress + Resize) ---
  {
    id: 'image-convert',
    name: 'Convertir imágenes',
    shortDescription: 'Conversor universal PNG, JPG y WebP con calidad, fondo y redimensionamiento en una sola pasada.',
    description: 'Detecta el formato original automáticamente y convierte a WebP, JPG o PNG con comparación visual antes/después.',
    category: 'images',
    icon: 'fx-image',
    inputFormats: ['png', 'jpg', 'webp'],
    acceptAttribute: '.png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp',
    outputFormats: ['webp', 'jpg', 'png'],
    minFiles: 1,
    maxFiles: 30,
    engineId: 'native-canvas',
    operationId: 'convert-universal',
    operationType: 'convert',
    fidelity: 'lossy',
    limitations: [
      'JPG no admite transparencia; las zonas transparentes se rellenan con el color elegido.',
      'Los metadatos EXIF no se copian al recodificar con Canvas.',
    ],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      {
        key: 'targetFormat',
        label: 'Formato de salida',
        type: 'select',
        defaultValue: 'webp',
        options: [
          { value: 'webp', label: 'WebP (moderno y ligero)' },
          { value: 'jpg', label: 'JPG (fotográfico)' },
          { value: 'png', label: 'PNG (sin pérdida adicional)' },
        ],
      },
      { key: 'quality', label: 'Calidad (WebP / JPG)', type: 'range', defaultValue: 85, min: 15, max: 100, step: 1, unit: '%' },
      {
        key: 'backgroundColor',
        label: 'Fondo para transparencia (solo JPG)',
        type: 'select',
        defaultValue: '#ffffff',
        options: [
          { value: '#ffffff', label: 'Blanco (#FFFFFF)' },
          { value: '#000000', label: 'Negro (#000000)' },
          { value: '#f1f5f9', label: 'Gris claro (#F1F5F9)' },
        ],
      },
      { key: 'width', label: 'Ancho opcional (px, 0 = original)', type: 'number', defaultValue: 0, min: 0, max: 12000, step: 10 },
      { key: 'height', label: 'Alto opcional (px, 0 = original)', type: 'number', defaultValue: 0, min: 0, max: 12000, step: 10 },
      { key: 'keepAspectRatio', label: 'Mantener relación de aspecto', type: 'boolean', defaultValue: true },
    ],
    keywords: ['convertir', 'imagen', 'png', 'jpg', 'jpeg', 'webp', 'png a jpg', 'jpg a png', 'jpg a webp', 'webp a png'],
  },
  {
    id: 'image-compress',
    name: 'Comprimir imágenes',
    shortDescription: 'Reduce el peso de imágenes con comparación visual antes y después.',
    description: 'Optimiza una o varias imágenes ajustando calidad, formato y lado máximo con deslizador visual comparativo.',
    category: 'images',
    icon: 'fx-image',
    inputFormats: ['jpg', 'png', 'webp'],
    acceptAttribute: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
    outputFormats: ['webp', 'jpg', 'png'],
    minFiles: 1,
    maxFiles: 30,
    engineId: 'native-canvas',
    operationId: 'compress',
    operationType: 'compress',
    fidelity: 'lossy',
    limitations: ['Para PNG fotográficos, exportar a WebP o JPG logra mayor reducción de tamaño.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      { key: 'quality', label: 'Calidad de compresión', type: 'range', defaultValue: 75, min: 15, max: 98, step: 1, unit: '%' },
      {
        key: 'outputFormat',
        label: 'Formato de salida',
        type: 'select',
        defaultValue: 'auto',
        options: [
          { value: 'auto', label: 'Automático (mismo o WebP para PNG)' },
          { value: 'webp', label: 'WebP (mejor compresión)' },
          { value: 'jpg', label: 'JPG' },
        ],
      },
      { key: 'maxDimension', label: 'Lado máximo opcional (px, 0 = original)', type: 'number', defaultValue: 0, min: 0, max: 12000, step: 100 },
    ],
    keywords: ['comprimir', 'reducir', 'peso', 'optimizar', 'tinypng', 'squoosh', 'imagen'],
  },
  {
    id: 'image-resize',
    name: 'Redimensionar imágenes',
    shortDescription: 'Cambia dimensiones por píxeles o porcentaje manteniendo la proporción.',
    description: 'Ajusta ancho, alto o escala porcentual y compara visualmente el resultado.',
    category: 'images',
    icon: 'fx-image',
    inputFormats: ['jpg', 'png', 'webp'],
    acceptAttribute: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
    outputFormats: ['png', 'jpg', 'webp'],
    minFiles: 1,
    maxFiles: 30,
    engineId: 'native-canvas',
    operationId: 'resize',
    operationType: 'transform',
    fidelity: 'lossy',
    limitations: ['Ampliar imágenes pequeñas puede suavizar detalles finos.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      { key: 'width', label: 'Ancho objetivo (px, 0 = automático)', type: 'number', defaultValue: 1280, min: 0, max: 12000, step: 10 },
      { key: 'height', label: 'Alto objetivo (px, 0 = automático)', type: 'number', defaultValue: 0, min: 0, max: 12000, step: 10 },
      { key: 'scalePercent', label: 'Escala porcentual (si ancho y alto = 0)', type: 'range', defaultValue: 100, min: 10, max: 200, step: 5, unit: '%' },
      { key: 'keepAspectRatio', label: 'Mantener relación de aspecto', type: 'boolean', defaultValue: true },
      {
        key: 'targetFormat',
        label: 'Formato de salida',
        type: 'select',
        defaultValue: 'keep',
        options: [
          { value: 'keep', label: 'Conservar formato original' },
          { value: 'webp', label: 'WebP' },
          { value: 'jpg', label: 'JPG' },
          { value: 'png', label: 'PNG' },
        ],
      },
      { key: 'quality', label: 'Calidad', type: 'range', defaultValue: 90, min: 20, max: 100, step: 1, unit: '%' },
    ],
    keywords: ['redimensionar', 'resize', 'tamano', 'resolucion', 'ancho', 'alto', 'porcentaje', 'imagen'],
  },

  // --- PDF ---
  {
    id: 'pdf-merge',
    name: 'Unir y organizar PDF',
    shortDescription: 'Combina PDFs visualizando miniaturas, reordenando documentos o páginas, rotando y excluyendo.',
    description: 'Organiza visualmente varios PDF por documentos o por páginas individuales sin rasterizar el contenido original.',
    category: 'pdf',
    icon: 'fx-pdf',
    inputFormats: ['pdf'],
    acceptAttribute: '.pdf,application/pdf',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 50,
    engineId: 'pdf-lib',
    operationId: 'merge',
    operationType: 'pack',
    fidelity: 'lossless',
    limitations: ['Los PDF protegidos con contraseña deben desbloquearse antes de procesarlos.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      { key: 'outputName', label: 'Nombre del PDF resultante', type: 'text', defaultValue: 'documento-unido.pdf', placeholder: 'documento-unido.pdf' },
    ],
    keywords: ['unir', 'combinar', 'organizar', 'reordenar', 'merge', 'pdf', 'ilovepdf'],
  },
  {
    id: 'pdf-split',
    name: 'Dividir PDF',
    shortDescription: 'Selecciona páginas visualmente, por rangos o en bloques fijos para extraer nuevos PDF.',
    description: 'Previsualiza las páginas de un PDF y extrae únicamente las seleccionadas, bloques de N páginas o archivos individuales.',
    category: 'pdf',
    icon: 'fx-pdf',
    inputFormats: ['pdf'],
    acceptAttribute: '.pdf,application/pdf',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 1,
    engineId: 'pdf-lib',
    operationId: 'split',
    operationType: 'extract',
    fidelity: 'lossless',
    limitations: ['Los rangos fuera del total de páginas se ignoran automáticamente.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'mode',
        label: 'Modo de extracción',
        type: 'select',
        defaultValue: 'range',
        options: [
          { value: 'range', label: 'Extraer páginas seleccionadas / rango en un PDF' },
          { value: 'chunk', label: 'Dividir en bloques de N páginas' },
          { value: 'each', label: 'Crear un PDF por cada página' },
        ],
      },
      { key: 'pageRange', label: 'Rango manual opcional (ej. 1-3, 5)', type: 'text', defaultValue: '', placeholder: 'Si dejas vacío, usa tu selección visual' },
      { key: 'chunkSize', label: 'Páginas por bloque (solo modo bloques)', type: 'number', defaultValue: 5, min: 1, max: 500, step: 1 },
    ],
    keywords: ['dividir', 'separar', 'extraer', 'paginas', 'split', 'pdf'],
  },
  {
    id: 'pdf-rotate',
    name: 'Rotar páginas PDF',
    shortDescription: 'Previsualiza y rota páginas individuales o todo el documento antes de exportar.',
    description: 'Aplica rotación en sentido horario por página individual en la vista previa o en bloque para varios documentos.',
    category: 'pdf',
    icon: 'fx-pdf',
    inputFormats: ['pdf'],
    acceptAttribute: '.pdf,application/pdf',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 20,
    engineId: 'pdf-lib',
    operationId: 'rotate',
    operationType: 'transform',
    fidelity: 'lossless',
    limitations: ['La rotación se suma de forma no destructiva a la orientación original.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'angle',
        label: 'Ángulo en lote (para múltiples PDF)',
        type: 'select',
        defaultValue: '90',
        options: [
          { value: '90', label: '90° derecha' },
          { value: '180', label: '180° invertir' },
          { value: '270', label: '270° izquierda' },
        ],
      },
      { key: 'pageRange', label: 'Rango en lote (vacío = todas)', type: 'text', defaultValue: '', placeholder: 'Ej. 1-2, 4' },
    ],
    keywords: ['rotar', 'girar', 'orientacion', 'pdf', 'paginas'],
  },
  {
    id: 'pdf-to-images',
    name: 'PDF a imágenes',
    shortDescription: 'Selecciona páginas de un PDF y renderízalas a PNG, JPG o WebP.',
    description: 'Previsualiza tu documento, elige qué páginas exportar y ajusta escala y calidad con PDF.js local.',
    category: 'pdf',
    icon: 'fx-pdf',
    inputFormats: ['pdf'],
    acceptAttribute: '.pdf,application/pdf',
    outputFormats: ['png', 'jpg', 'webp'],
    minFiles: 1,
    maxFiles: 1,
    engineId: 'pdfjs',
    operationId: 'pdf-to-images',
    operationType: 'convert',
    fidelity: 'lossy',
    limitations: ['Documentos extensos a escala 3x consumen más memoria RAM en el dispositivo.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      {
        key: 'format',
        label: 'Formato de imagen',
        type: 'select',
        defaultValue: 'png',
        options: [
          { value: 'png', label: 'PNG (sin pérdida adicional)' },
          { value: 'jpg', label: 'JPG (más ligero)' },
          { value: 'webp', label: 'WebP (moderno)' },
        ],
      },
      { key: 'scale', label: 'Escala de renderizado', type: 'range', defaultValue: 1.5, min: 0.75, max: 3, step: 0.25, unit: 'x' },
      { key: 'quality', label: 'Calidad (JPG / WebP)', type: 'range', defaultValue: 90, min: 30, max: 100, step: 5, unit: '%' },
    ],
    keywords: ['pdf', 'imagenes', 'png', 'jpg', 'webp', 'paginas', 'renderizar'],
  },
  {
    id: 'images-to-pdf',
    name: 'Imágenes a PDF',
    shortDescription: 'Reordena imágenes y conviértelas en un PDF con tamaño, orientación y márgenes configurables.',
    description: 'Agrupa imágenes PNG, JPG o WebP en un documento PDF multipágina con vista previa del resultado.',
    category: 'pdf',
    icon: 'fx-pdf',
    inputFormats: ['png', 'jpg', 'webp'],
    acceptAttribute: '.png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 50,
    engineId: 'pdf-lib',
    operationId: 'images-to-pdf',
    operationType: 'convert',
    fidelity: 'lossless',
    limitations: ['Las imágenes WebP se convierten a PNG antes de incrustarse en el PDF.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'pageSize',
        label: 'Tamaño de página',
        type: 'select',
        defaultValue: 'fit',
        options: [
          { value: 'fit', label: 'Ajustar al tamaño de cada imagen' },
          { value: 'a4', label: 'A4 estándar' },
        ],
      },
      {
        key: 'orientation',
        label: 'Orientación (solo A4)',
        type: 'select',
        defaultValue: 'portrait',
        options: [
          { value: 'portrait', label: 'Vertical' },
          { value: 'landscape', label: 'Horizontal' },
        ],
      },
      { key: 'margin', label: 'Margen (pt)', type: 'range', defaultValue: 24, min: 0, max: 72, step: 4, unit: 'pt' },
      { key: 'outputName', label: 'Nombre del PDF', type: 'text', defaultValue: 'imagenes.pdf', placeholder: 'imagenes.pdf' },
    ],
    keywords: ['imagenes', 'fotos', 'jpg', 'png', 'pdf', 'crear pdf'],
  },

  // --- OFFICE ---
  {
    id: 'word-to-pdf',
    name: 'Word (DOCX) a PDF',
    shortDescription: 'Reconstrucción estructural local de documentos DOCX a PDF con vista previa inmediata.',
    description: 'Extrae párrafos y texto estructurado de archivos .docx para generar un PDF paginado localmente.',
    category: 'office',
    icon: 'fx-office',
    inputFormats: ['docx'],
    acceptAttribute: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 10,
    engineId: 'ooxml-pdf',
    operationId: 'docx-to-pdf',
    operationType: 'convert',
    fidelity: 'structural',
    qualityLossWarning: 'Reconstrucción estructural local: preserva texto y párrafos. Imágenes incrustadas, encabezados complejos, gráficos y fuentes propietarias de Word requieren LibreOffice WASM (bloqueado en GitHub Pages por COOP/COEP y >150 MB).',
    limitations: ['Solo admite formato .docx (OpenXML).'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      { key: 'fontSize', label: 'Tamaño de fuente base (pt)', type: 'number', defaultValue: 11, min: 8, max: 18, step: 1 },
    ],
    keywords: ['word', 'docx', 'pdf', 'documento', 'office', 'convertir'],
  },
  {
    id: 'pptx-to-pdf',
    name: 'PowerPoint (PPTX) a PDF',
    shortDescription: 'Reconstrucción estructural de diapositivas PPTX a páginas PDF 16:9.',
    description: 'Extrae el contenido textual de cada diapositiva de un archivo .pptx en un PDF apaisado 16:9.',
    category: 'office',
    icon: 'fx-office',
    inputFormats: ['pptx'],
    acceptAttribute: '.pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 10,
    engineId: 'ooxml-pdf',
    operationId: 'pptx-to-pdf',
    operationType: 'convert',
    fidelity: 'structural',
    qualityLossWarning: 'Reconstrucción estructural local: conserva el orden y texto de cada diapositiva en 16:9; fondos, formas vectoriales, gráficos y animaciones no se replican visualmente.',
    limitations: ['Solo admite formato .pptx (OpenXML).'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [],
    keywords: ['powerpoint', 'pptx', 'diapositivas', 'slides', 'pdf', 'office'],
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel (XLSX) a PDF',
    shortDescription: 'Exporta hojas de cálculo XLSX a tablas paginadas en PDF apaisado.',
    description: 'Lee hojas y celdas de libros Excel (.xlsx) y las presenta como tablas limpias en PDF.',
    category: 'office',
    icon: 'fx-office',
    inputFormats: ['xlsx'],
    acceptAttribute: '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    outputFormats: ['pdf'],
    minFiles: 1,
    maxFiles: 10,
    engineId: 'ooxml-pdf',
    operationId: 'xlsx-to-pdf',
    operationType: 'convert',
    fidelity: 'structural',
    qualityLossWarning: 'Reconstrucción estructural local: exporta hojas y valores calculados en formato tabular; gráficos, celdas combinadas complejas y estilos condicionales no se renderizan.',
    limitations: ['Solo admite formato .xlsx (OpenXML).'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [],
    keywords: ['excel', 'xlsx', 'hoja de calculo', 'tabla', 'pdf', 'office'],
  },

  // --- VIDEO ---
  {
    id: 'video-convert',
    name: 'Convertir video',
    shortDescription: 'Previsualiza y convierte videos entre MP4 y WebM con WebCodecs acelerado.',
    description: 'Reproduce tu video original, convierte localmente entre MP4 y WebM con Mediabunny y compara el resultado.',
    category: 'video',
    icon: 'fx-video',
    inputFormats: ['mp4', 'webm', 'mov', 'mkv'],
    acceptAttribute: '.mp4,.webm,.mov,.mkv,video/mp4,video/webm,video/quicktime',
    outputFormats: ['mp4', 'webm'],
    minFiles: 1,
    maxFiles: 5,
    engineId: 'mediabunny',
    operationId: 'video-convert',
    operationType: 'convert',
    fidelity: 'lossy',
    limitations: ['Requiere soporte de WebCodecs en el navegador (Chrome, Edge, Safari moderno).'],
    requiredCapabilities: ['webCodecs'],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      {
        key: 'targetFormat',
        label: 'Contenedor de salida',
        type: 'select',
        defaultValue: 'mp4',
        options: [
          { value: 'mp4', label: 'MP4 (H.264 / AAC)' },
          { value: 'webm', label: 'WebM (VP9 / Opus)' },
        ],
      },
      { key: 'discardAudio', label: 'Eliminar pista de audio', type: 'boolean', defaultValue: false },
    ],
    keywords: ['video', 'mp4', 'webm', 'mov', 'mkv', 'convertir', 'webcodecs'],
  },
  {
    id: 'video-compress',
    name: 'Comprimir video',
    shortDescription: 'Reduce el peso de un video ajustando resolución y bitrate con vista previa.',
    description: 'Recodifica video localmente mediante WebCodecs y reproduce el resultado para verificar calidad visual.',
    category: 'video',
    icon: 'fx-video',
    inputFormats: ['mp4', 'webm', 'mov', 'mkv'],
    acceptAttribute: '.mp4,.webm,.mov,.mkv,video/mp4,video/webm,video/quicktime',
    outputFormats: ['mp4'],
    minFiles: 1,
    maxFiles: 5,
    engineId: 'mediabunny',
    operationId: 'video-compress',
    operationType: 'compress',
    fidelity: 'lossy',
    limitations: ['Requiere WebCodecs. Videos extensos dependen del hardware local.'],
    requiredCapabilities: ['webCodecs'],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'maxHeight',
        label: 'Resolución máxima',
        type: 'select',
        defaultValue: '720',
        options: [
          { value: '1080', label: '1080p (Full HD)' },
          { value: '720', label: '720p (HD equilibrado)' },
          { value: '480', label: '480p (Ligero)' },
        ],
      },
      { key: 'bitrateMbps', label: 'Bitrate objetivo (Mbps)', type: 'range', defaultValue: 2, min: 0.5, max: 8, step: 0.5, unit: 'Mbps' },
    ],
    keywords: ['comprimir', 'reducir', 'video', 'mp4', 'tamano', 'bitrate'],
  },

  // --- AUDIO ---
  {
    id: 'video-extract-audio',
    name: 'Extraer audio de video',
    shortDescription: 'Separa y reproduce la pista de audio de cualquier video compatible.',
    description: 'Extrae audio a WAV, M4A u OGG localmente y continúa convirtiéndolo sin descargar.',
    category: 'audio',
    icon: 'fx-audio',
    inputFormats: ['mp4', 'webm', 'mov', 'mkv'],
    acceptAttribute: '.mp4,.webm,.mov,.mkv,video/mp4,video/webm,video/quicktime',
    outputFormats: ['wav', 'm4a', 'ogg'],
    minFiles: 1,
    maxFiles: 10,
    engineId: 'mediabunny',
    operationId: 'extract-audio',
    operationType: 'extract',
    fidelity: 'lossless',
    limitations: ['El video debe contener una pista de audio decodificable por el navegador.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'targetFormat',
        label: 'Formato de audio',
        type: 'select',
        defaultValue: 'wav',
        options: [
          { value: 'wav', label: 'WAV (PCM sin compresión)' },
          { value: 'm4a', label: 'M4A (AAC)' },
          { value: 'ogg', label: 'OGG (Opus)' },
        ],
      },
    ],
    keywords: ['extraer', 'sacar audio', 'audio', 'video', 'mp4', 'wav', 'm4a', 'ogg'],
  },
  {
    id: 'audio-convert',
    name: 'Convertir audio',
    shortDescription: 'Reproduce y convierte pistas de audio entre WAV, M4A y OGG.',
    description: 'Convierte archivos MP3, WAV, FLAC, OGG o M4A localmente con reproductor integrado para original y resultado.',
    category: 'audio',
    icon: 'fx-audio',
    inputFormats: ['wav', 'mp3', 'ogg', 'm4a', 'flac'],
    acceptAttribute: '.wav,.mp3,.ogg,.m4a,.flac,audio/*',
    outputFormats: ['wav', 'm4a', 'ogg'],
    minFiles: 1,
    maxFiles: 20,
    engineId: 'mediabunny',
    operationId: 'audio-convert',
    operationType: 'convert',
    fidelity: 'lossy',
    limitations: [
      'Convertir desde MP3/M4A a WAV no recupera frecuencias perdidas previamente.',
      'M4A/OGG requiere WebCodecs AudioEncoder; WAV funciona con Web Audio API en todos los navegadores.',
    ],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'targetFormat',
        label: 'Formato de salida',
        type: 'select',
        defaultValue: 'wav',
        options: [
          { value: 'wav', label: 'WAV (PCM sin compresión)' },
          { value: 'm4a', label: 'M4A (AAC)' },
          { value: 'ogg', label: 'OGG (Opus)' },
        ],
      },
    ],
    keywords: ['audio', 'convertir', 'mp3', 'wav', 'flac', 'ogg', 'm4a'],
  },

  // --- ARCHIVES ---
  {
    id: 'zip-create',
    name: 'Crear ZIP',
    shortDescription: 'Empaqueta múltiples archivos en un único archivo ZIP con nivel configurable.',
    description: 'Comprime cualquier conjunto de archivos localmente en un contenedor ZIP estándar.',
    category: 'archives',
    icon: 'fx-archive',
    inputFormats: ['*'],
    acceptAttribute: '*/*',
    outputFormats: ['zip'],
    minFiles: 1,
    maxFiles: 200,
    engineId: 'zip-js',
    operationId: 'create-zip',
    operationType: 'pack',
    fidelity: 'lossless',
    limitations: ['Archivos ya comprimidos (JPG, MP4, ZIP) muestran poca reducción adicional.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      { key: 'archiveName', label: 'Nombre del archivo ZIP', type: 'text', defaultValue: 'fluxen-archivo.zip', placeholder: 'archivo.zip' },
      { key: 'level', label: 'Nivel de compresión (0 = almacenar, 9 = máximo)', type: 'range', defaultValue: 6, min: 0, max: 9, step: 1 },
    ],
    keywords: ['zip', 'comprimir', 'empaquetar', 'archivo', 'comprimido'],
  },
  {
    id: 'zip-extract',
    name: 'Explorar y extraer ZIP',
    shortDescription: 'Inspecciona el contenido de un ZIP, selecciona archivos concretos y continúa procesándolos.',
    description: 'Explora la estructura de un archivo ZIP sin descomprimir todo en memoria, protege contra Zip-Slip y extrae solo lo que necesites.',
    category: 'archives',
    icon: 'fx-archive',
    inputFormats: ['zip'],
    acceptAttribute: '.zip,application/zip',
    outputFormats: ['*'],
    minFiles: 1,
    maxFiles: 1,
    engineId: 'zip-js',
    operationId: 'extract-zip',
    operationType: 'extract',
    fidelity: 'lossless',
    limitations: [
      'Límite de seguridad anti bombas de descompresión: 500 archivos o 512 MB por operación.',
      'Solo admite archivos ZIP estándar.',
    ],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: false,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [],
    keywords: ['zip', 'extraer', 'descomprimir', 'abrir', 'abrir zip', 'explorar', 'unzip'],
  },

  // --- DATA ---
  {
    id: 'csv-to-json',
    name: 'CSV a JSON',
    shortDescription: 'Previsualiza tablas CSV y conviértelas en arreglos JSON estructurados.',
    description: 'Inspecciona filas y columnas de tu CSV antes de convertirlo a JSON según RFC 4180.',
    category: 'data',
    icon: 'fx-data',
    inputFormats: ['csv'],
    acceptAttribute: '.csv,text/csv',
    outputFormats: ['json'],
    minFiles: 1,
    maxFiles: 20,
    engineId: 'papaparse',
    operationId: 'csv-to-json',
    operationType: 'convert',
    fidelity: 'lossless',
    limitations: ['Asume codificación UTF-8.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      { key: 'hasHeader', label: 'Primera fila contiene encabezados', type: 'boolean', defaultValue: true },
      { key: 'dynamicTyping', label: 'Convertir números y booleanos automáticamente', type: 'boolean', defaultValue: true },
      { key: 'pretty', label: 'Formatear JSON con sangría', type: 'boolean', defaultValue: true },
    ],
    keywords: ['csv', 'json', 'tabla', 'datos', 'convertir'],
  },
  {
    id: 'json-to-csv',
    name: 'JSON a CSV',
    shortDescription: 'Valida sintaxis JSON, previsualiza su estructura y exporta a CSV.',
    description: 'Inspecciona archivos JSON formateados y exporta colecciones de objetos a formato tabular CSV.',
    category: 'data',
    icon: 'fx-data',
    inputFormats: ['json'],
    acceptAttribute: '.json,application/json',
    outputFormats: ['csv'],
    minFiles: 1,
    maxFiles: 20,
    engineId: 'papaparse',
    operationId: 'json-to-csv',
    operationType: 'convert',
    fidelity: 'structural',
    qualityLossWarning: 'Objetos o arreglos anidados se serializan como texto JSON dentro de su columna.',
    limitations: ['El archivo debe contener JSON válido (arreglo de objetos u objeto raíz).'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'delimiter',
        label: 'Delimitador',
        type: 'select',
        defaultValue: ',',
        options: [
          { value: ',', label: 'Coma (,)' },
          { value: ';', label: 'Punto y coma (;)' },
          { value: '\t', label: 'Tabulador (TSV)' },
        ],
      },
    ],
    keywords: ['json', 'csv', 'excel', 'datos', 'tabla', 'exportar'],
  },
  {
    id: 'xlsx-to-csv',
    name: 'XLSX a CSV',
    shortDescription: 'Explora hojas de Excel (.xlsx), selecciona una hoja y exporta a CSV o continúa a JSON.',
    description: 'Previsualiza las hojas y filas de un libro Excel localmente y exporta la hoja seleccionada o todas a CSV.',
    category: 'data',
    icon: 'fx-data',
    inputFormats: ['xlsx'],
    acceptAttribute: '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    outputFormats: ['csv'],
    minFiles: 1,
    maxFiles: 10,
    engineId: 'ooxml-csv',
    operationId: 'xlsx-to-csv',
    operationType: 'convert',
    fidelity: 'structural',
    qualityLossWarning: 'CSV conserva únicamente valores de celdas; estilos, fórmulas y gráficos no se incluyen.',
    limitations: ['Solo admite libros modernos .xlsx (OpenXML).'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    parameters: [
      {
        key: 'sheetMode',
        label: 'Hojas a exportar',
        type: 'select',
        defaultValue: 'selected',
        options: [
          { value: 'selected', label: 'Solo la hoja seleccionada en vista previa' },
          { value: 'all', label: 'Todas las hojas (un CSV por hoja)' },
          { value: 'first', label: 'Solo la primera hoja' },
        ],
      },
      {
        key: 'delimiter',
        label: 'Delimitador',
        type: 'select',
        defaultValue: ',',
        options: [
          { value: ',', label: 'Coma (,)' },
          { value: ';', label: 'Punto y coma (;)' },
        ],
      },
    ],
    keywords: ['xlsx', 'excel', 'csv', 'excel a json', 'hoja', 'datos', 'convertir'],
  },

  // --- UTILITIES ---
  {
    id: 'file-inspect',
    name: 'Inspección de archivos',
    shortDescription: 'Detecta el formato real por firma binaria, MIME, cabecera hex y discrepancias.',
    description: 'Analiza archivos localmente mediante magic bytes para detectar extensiones engañosas e inspeccionar metadatos.',
    category: 'utilities',
    icon: 'fx-utility',
    inputFormats: ['*'],
    acceptAttribute: '*/*',
    outputFormats: ['json'],
    minFiles: 1,
    maxFiles: 25,
    engineId: 'file-inspector',
    operationId: 'inspect',
    operationType: 'inspect',
    fidelity: 'lossless',
    limitations: ['La detección profunda de códecs internos depende de los encabezados del contenedor.'],
    requiredCapabilities: [],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [],
    keywords: ['inspeccionar', 'magic bytes', 'formato', 'extension', 'mime', 'hex', 'metadatos'],
  },
  {
    id: 'hash-sha256',
    name: 'Cálculo SHA-256',
    shortDescription: 'Calcula huellas criptográficas SHA-256, SHA-512 y SHA-1 y verifica integridad.',
    description: 'Genera hashes criptográficos mediante Web Crypto API nativa con verificación directa contra un hash esperado.',
    category: 'utilities',
    icon: 'fx-utility',
    inputFormats: ['*'],
    acceptAttribute: '*/*',
    outputFormats: ['json'],
    minFiles: 1,
    maxFiles: 50,
    engineId: 'web-crypto',
    operationId: 'hash',
    operationType: 'inspect',
    fidelity: 'lossless',
    limitations: ['Web Crypto API requiere contexto seguro (HTTPS o localhost).'],
    requiredCapabilities: ['webCrypto'],
    offlineCapable: true,
    supportsBatch: true,
    supportsCancel: true,
    supportsRealProgress: true,
    availability: 'available',
    featured: true,
    parameters: [
      {
        key: 'algorithm',
        label: 'Algoritmo',
        type: 'select',
        defaultValue: 'SHA-256',
        options: [
          { value: 'SHA-256', label: 'SHA-256 (Recomendado)' },
          { value: 'SHA-512', label: 'SHA-512' },
          { value: 'SHA-384', label: 'SHA-384' },
          { value: 'SHA-1', label: 'SHA-1 (Compatibilidad)' },
        ],
      },
      {
        key: 'expectedHash',
        label: 'Hash esperado (opcional, para verificación)',
        type: 'text',
        defaultValue: '',
        placeholder: 'Pega aquí un hash hexadecimal para comparar...',
      },
    ],
    keywords: ['sha256', 'sha-256', 'hash', 'checksum', 'integridad', 'verificar', 'crypto'],
  },
];

const SHORTCUT_IDS = new Set(CONVERSION_SHORTCUTS.map((s) => s.id));
const ALL_TOOLS: readonly ToolDefinition[] = [
  ...TOOLS,
  ...UNIVERSAL_EXTENDED_TOOLS.filter((t) => !SHORTCUT_IDS.has(t.id)),
];

@Injectable({ providedIn: 'root' })
export class ToolRegistryService {
  readonly categories = FLUXEN_CATEGORIES;
  readonly baseTools = TOOLS;
  readonly tools = ALL_TOOLS;
  readonly shortcuts = CONVERSION_SHORTCUTS;

  getAvailableTools(): readonly ToolDefinition[] {
    return this.tools.filter((t) => t.availability === 'available');
  }

  getTool(id: string): ToolDefinition | undefined {
    const shortcut = this.shortcuts.find((s) => s.id === id);
    if (shortcut) {
      return this.tools.find((t) => t.id === shortcut.targetToolId);
    }
    return this.tools.find((t) => t.id === id);
  }

  getOrbitCapabilities(): {
    readonly app: string;
    readonly version: string;
    readonly totalTools: number;
    readonly categories: readonly { id: FileCategory; label: string; count: number }[];
  } {
    return {
      app: 'fluxen',
      version: '1.0.0',
      totalTools: this.getAvailableTools().length,
      categories: this.categories.map((c) => ({
        id: c.id,
        label: c.label,
        count: this.getByCategory(c.id).length,
      })),
    };
  }

  getShortcut(id: string): ConversionShortcut | undefined {
    return this.shortcuts.find((s) => s.id === id);
  }

  getByCategory(category: FileCategory): readonly ToolDefinition[] {
    return this.getAvailableTools().filter((t) => t.category === category);
  }

  getCategoryMeta(category: FileCategory): CategoryMeta | undefined {
    return this.categories.find((c) => c.id === category);
  }

  searchShortcuts(query: string): readonly ConversionShortcut[] {
    const normalized = this.normalize(query);
    if (!normalized) return [];
    const terms = normalized.split(/\s+/).filter(Boolean);
    return this.shortcuts.filter((s) => {
      const hay = this.normalize([s.label, ...s.keywords].join(' '));
      return terms.every((t) => hay.includes(t));
    });
  }

  search(query: string, category?: FileCategory | 'all'): readonly ToolDefinition[] {
    const base =
      category && category !== 'all' ? this.getByCategory(category) : this.getAvailableTools();
    const normalized = this.normalize(query);
    if (!normalized) return base;

    const terms = normalized.split(/\s+/).filter(Boolean);
    return base.filter((tool) => {
      const haystack = this.normalize(
        [
          tool.name,
          tool.shortDescription,
          tool.description,
          tool.category,
          tool.operationType,
          ...tool.inputFormats,
          ...tool.outputFormats,
          ...tool.keywords,
        ].join(' ')
      );
      return terms.every((term) => haystack.includes(term));
    });
  }

  findCompatibleToolsForFormats(
    formatIds: readonly string[],
    excludeToolId?: string
  ): readonly ToolDefinition[] {
    if (formatIds.length === 0) return [];
    const uniqueFormats = Array.from(new Set(formatIds));

    return this.getAvailableTools()
      .filter((tool) => {
        if (excludeToolId && tool.id === excludeToolId) return false;
        if ((tool.archetype ?? 'file-workspace') !== 'file-workspace') return false;
        if (tool.inputFormats.includes('*')) return true;
        return uniqueFormats.every((fmt) => tool.inputFormats.includes(fmt));
      })
      .sort((a, b) => {
        const aSpecific = a.inputFormats.includes('*') ? 1 : 0;
        const bSpecific = b.inputFormats.includes('*') ? 1 : 0;
        return aSpecific - bSpecific;
      });
  }

  private normalize(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }
}
