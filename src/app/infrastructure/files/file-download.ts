export function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function replaceExtension(fileName: string, nextExt: string): string {
  const cleanExt = nextExt.replace(/^\./, '');
  const idx = fileName.lastIndexOf('.');
  return idx > 0 ? `${fileName.slice(0, idx)}.${cleanExt}` : `${fileName}.${cleanExt}`;
}
