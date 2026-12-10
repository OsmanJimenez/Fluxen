export function collectBrowserInfo() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return [] as Array<{ label: string; value: string }>;
  return [
    { label: 'Viewport', value: `${window.innerWidth} × ${window.innerHeight} px` },
    { label: 'Pantalla', value: `${window.screen.width} × ${window.screen.height} px (DPR ${window.devicePixelRatio})` },
    { label: 'Idioma', value: navigator.language },
    { label: 'Núcleos lógicos', value: String(navigator.hardwareConcurrency ?? '-') },
    { label: 'Web Crypto API', value: typeof crypto?.subtle !== 'undefined' ? 'Disponible' : 'No disponible' },
    { label: 'Service Worker', value: 'serviceWorker' in navigator ? 'Disponible' : 'No disponible' },
    { label: 'WebAssembly', value: typeof WebAssembly !== 'undefined' ? 'Disponible' : 'No disponible' },
    { label: 'En línea', value: navigator.onLine ? 'Sí' : 'Offline' },
  ];
}