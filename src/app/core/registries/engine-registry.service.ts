import { Injectable } from '@angular/core';
import { EngineAdapter, EngineDescriptor, EngineId } from '../models/engine.model';

const ENGINE_DESCRIPTORS: readonly EngineDescriptor[] = [
  {
    id: 'native-canvas',
    name: 'Browser Canvas / OffscreenCanvas',
    version: 'Native',
    license: 'Web Standard',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 0,
    description: 'Decodificación y codificación de imágenes acelerada por el navegador sin dependencias externas.',
  },
  {
    id: 'pdf-lib',
    name: '@cantoo/pdf-lib',
    version: '2.5.x',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 380,
    description: 'Creación y manipulación vectorial de documentos PDF en TypeScript puro.',
  },
  {
    id: 'pdfjs',
    name: 'PDF.js (pdfjs-dist)',
    version: '5.4.x',
    license: 'Apache-2.0',
    runtime: 'worker',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 640,
    description: 'Renderizado de páginas PDF a imágenes mediante worker local autoalojado.',
  },
  {
    id: 'ooxml-pdf',
    name: 'Fluxen OOXML Structural PDF',
    version: '0.1.0',
    license: 'MIT + BSD-3-Clause',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 420,
    description: 'Conversión estructural local de DOCX, PPTX y XLSX a PDF usando @zip.js/zip.js y @cantoo/pdf-lib.',
  },
  {
    id: 'mediabunny',
    name: 'Mediabunny + WebCodecs',
    version: '1.66.x',
    license: 'MPL-2.0',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 160,
    description: 'Demuxing, muxing y transcodificación multimedia local aprovechando WebCodecs y Web Audio API.',
  },
  {
    id: 'zip-js',
    name: '@zip.js/zip.js',
    version: '2.25.x',
    license: 'BSD-3-Clause',
    runtime: 'worker',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 95,
    description: 'Compresión y extracción ZIP con streaming y validaciones de seguridad.',
  },
  {
    id: 'papaparse',
    name: 'PapaParse',
    version: '5.5.x',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 20,
    description: 'Parser y serializador CSV RFC 4180 rápido y sin dependencias.',
  },
  {
    id: 'ooxml-csv',
    name: 'Fluxen OOXML Spreadsheet Reader',
    version: '0.1.0',
    license: 'MIT + BSD-3-Clause',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 110,
    description: 'Lectura local de libros Excel (.xlsx) mediante descompresión ZIP y análisis XML nativo.',
  },
  {
    id: 'web-crypto',
    name: 'Web Crypto API',
    version: 'Native',
    license: 'Web Standard',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 0,
    description: 'Cálculo nativo de hashes criptográficos SHA-1, SHA-256, SHA-384 y SHA-512.',
  },
  {
    id: 'file-inspector',
    name: 'Fluxen Binary Magic Inspector',
    version: '0.2.0',
    license: 'MIT',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 8,
    description: 'Detección de firmas binarias, visor hexadecimal, comparador binario y detector de duplicados.',
  },
  {
    id: 'dev-text',
    name: 'Fluxen Developer & Text Engine',
    version: '1.0.0',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 18,
    description: 'Motor local para 160+ herramientas de desarrollo, JSON, YAML, XML, SQL, Regex, Diff, Encoders y Markdown.',
  },
  {
    id: 'calculator',
    name: 'Fluxen Declarative Calculator Engine',
    version: '1.0.0',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 14,
    description: 'Motor declarativo para calculadoras financieras, matemáticas, unidades, fechas, red/CIDR y estadística.',
  },
  {
    id: 'barcode',
    name: 'Fluxen QR & Barcode SVG Engine',
    version: '1.0.0',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 6,
    description: 'Generación vectorial SVG local de códigos QR, Wi-Fi QR, vCard QR y códigos de barras lineales.',
  },
  {
    id: 'business-doc',
    name: 'Fluxen Business PDF Engine',
    version: '1.0.0',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 380,
    description: 'Generación local de facturas, recibos, cotizaciones, órdenes de compra y notas crédito en PDF.',
  },
  {
    id: 'design-social',
    name: 'Fluxen Design & Social Engine',
    version: '1.0.0',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 10,
    description: 'Colorimetría, contraste WCAG, gradientes, sombras CSS, optimizador SVG y plantillas sociales.',
  },
  {
    id: 'data-studio',
    name: 'Fluxen Data Studio Engine',
    version: '1.0.0',
    license: 'MIT',
    runtime: 'js',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 24,
    description: 'Análisis, limpieza, deduplicación, filtrado, SQL y generación sintética de datos CSV/JSON.',
  },
  {
    id: 'web-audio',
    name: 'Web Audio DSP & Synth Engine',
    version: 'Native',
    license: 'Web Standard',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 6,
    description: 'Procesamiento DSP de audio (recorte, volumen, fade, normalización, reversa, mono) y sintetizadores.',
  },
  {
    id: 'media-capture',
    name: 'MediaDevices Capture Engine',
    version: 'Native',
    license: 'Web Standard',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 2,
    description: 'Captura local bajo permiso explícito de pantalla, cámara web, voz y escaneo de códigos.',
  },
  {
    id: 'http-client',
    name: 'Browser Fetch HTTP Client',
    version: 'Native',
    license: 'Web Standard',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 4,
    description: 'Cliente HTTP explícito iniciado por el usuario con generación de fragmentos cURL y Fetch.',
  },
];

@Injectable({ providedIn: 'root' })
export class EngineRegistryService {
  readonly descriptors = ENGINE_DESCRIPTORS;
  private readonly loadedAdapters = new Map<EngineId, EngineAdapter>();

  getDescriptor(id: EngineId): EngineDescriptor {
    const found = this.descriptors.find((d) => d.id === id);
    if (!found) {
      throw new Error(`Motor no registrado: ${id}`);
    }
    return found;
  }

  getLoadedEngineIds(): readonly EngineId[] {
    return Array.from(this.loadedAdapters.keys());
  }

  async resolve(id: EngineId): Promise<EngineAdapter> {
    const cached = this.loadedAdapters.get(id);
    if (cached) return cached;

    const adapter = await this.lazyLoadAdapter(id);
    this.loadedAdapters.set(id, adapter);
    return adapter;
  }

  private async lazyLoadAdapter(id: EngineId): Promise<EngineAdapter> {
    const descriptor = this.getDescriptor(id);
    switch (id) {
      case 'native-canvas': {
        const mod = await import('../../engines/image/canvas-image.engine');
        return new mod.CanvasImageEngine(descriptor);
      }
      case 'pdf-lib': {
        const mod = await import('../../engines/pdf/pdf-lib.engine');
        return new mod.PdfLibEngine(descriptor);
      }
      case 'pdfjs': {
        const mod = await import('../../engines/pdf/pdfjs.engine');
        return new mod.PdfJsEngine(descriptor);
      }
      case 'ooxml-pdf': {
        const mod = await import('../../engines/office/ooxml-pdf.engine');
        return new mod.OoxmlPdfEngine(descriptor);
      }
      case 'mediabunny': {
        const mod = await import('../../engines/media/mediabunny.engine');
        return new mod.MediabunnyEngine(descriptor);
      }
      case 'zip-js': {
        const mod = await import('../../engines/archive/zip-js.engine');
        return new mod.ZipJsEngine(descriptor);
      }
      case 'papaparse': {
        const mod = await import('../../engines/data/papaparse.engine');
        return new mod.PapaParseEngine(descriptor);
      }
      case 'ooxml-csv': {
        const mod = await import('../../engines/data/ooxml-csv.engine');
        return new mod.OoxmlCsvEngine(descriptor);
      }
      case 'web-crypto': {
        const mod = await import('../../engines/utilities/web-crypto.engine');
        return new mod.WebCryptoEngine(descriptor);
      }
      case 'file-inspector': {
        const mod = await import('../../engines/utilities/file-inspector.engine');
        return new mod.FileInspectorEngine(descriptor);
      }
      case 'dev-text': {
        const mod = await import('../../engines/dev/dev-text.engine');
        return new mod.DevTextEngine(descriptor);
      }
      case 'calculator': {
        const mod = await import('../../engines/utilities/calculator.engine');
        return new mod.CalculatorEngine(descriptor);
      }
      case 'barcode': {
        const mod = await import('../../engines/utilities/barcode.engine');
        return new mod.BarcodeEngine(descriptor);
      }
      case 'business-doc': {
        const mod = await import('../../engines/business/business-doc.engine');
        return new mod.BusinessDocEngine(descriptor);
      }
      case 'design-social': {
        const mod = await import('../../engines/design/design-social.engine');
        return new mod.DesignSocialEngine(descriptor);
      }
      case 'data-studio': {
        const mod = await import('../../engines/data/data-studio.engine');
        return new mod.DataStudioEngine(descriptor);
      }
      case 'web-audio': {
        const mod = await import('../../engines/media/web-audio.engine');
        return new mod.WebAudioEngine(descriptor);
      }
      case 'media-capture': {
        const mod = await import('../../engines/media/media-capture.engine');
        return new mod.MediaCaptureEngine(descriptor);
      }
      case 'http-client': {
        const mod = await import('../../engines/dev/http-client.engine');
        return new mod.HttpClientEngine(descriptor);
      }
    }
  }
}

