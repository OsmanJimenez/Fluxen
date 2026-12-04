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
    version: '0.1.0',
    license: 'MIT',
    runtime: 'native',
    requiresCrossOriginIsolation: false,
    offlineCapable: true,
    estimatedDownloadKb: 5,
    description: 'Detección de firmas binarias, discrepancias de extensión y volcado hexadecimal de cabecera.',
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
    }
  }
}

